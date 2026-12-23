// The CDN's Age can already exceed the HTTP freshness window. Keep the HTML
// briefly in this tab so a click can also reuse a download still in progress.
const pages = new Map<string, { expires: number; html: Promise<string | null> }>();
const connection = (navigator as Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
}).connection;

function newsPage(url: URL | HTMLAnchorElement, preload = false) {
  const path = url.pathname;
  if (
    url.origin !== location.origin || url.search ||
    !/^\/(daily\/\d{4}-\d\d-\d\d|blog\/dailynews_[\w-]+)$/.test(path)
  ) return;
  if (preload && (path === location.pathname || connection?.saveData || connection?.effectiveType?.includes("2g"))) return;

  const page = pages.get(path);
  if (page && page.expires > Date.now()) return page.html;
  pages.delete(path);
  if (pages.size >= 12) pages.delete(pages.keys().next().value!);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);
  const options = { signal: controller.signal, priority: preload ? "low" : "auto" } as const;
  const html = fetch(path, options)
    .then((response) => {
      if (!response.ok || response.redirected || !response.headers.get("content-type")?.startsWith("text/html")) {
        return null;
      }
      return response.text();
    })
    .catch(() => null)
    .finally(() => clearTimeout(timeout));
  pages.set(path, { expires: Date.now() + 60_000, html });
  html.then((result) => {
    if (!result && pages.get(path)?.html === html) pages.delete(path);
  });
  return html;
}

function prefetch(link: HTMLAnchorElement) {
  void newsPage(link, true);
}

let observer: IntersectionObserver | undefined;
function prepareLinks() {
  clearTimeout(hover);
  observer?.disconnect();
  observer = undefined;
  if (matchMedia("(hover: none)").matches && "IntersectionObserver" in window) {
    observer = new IntersectionObserver((entries, current) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && target instanceof HTMLAnchorElement) {
          current.unobserve(target);
          prefetch(target);
        }
      }
    });
  }
  document.querySelectorAll<HTMLAnchorElement>("a[data-prefetch]").forEach((link) => {
    if (link.dataset.prefetch === "touch") observer?.observe(link);
    else prefetch(link);
  });
}

let hover: ReturnType<typeof setTimeout>;
document.addEventListener("pointerover", (event) => {
  const link = event.target instanceof Element && event.target.closest("a[href]");
  if (link instanceof HTMLAnchorElement && event.pointerType === "mouse") {
    clearTimeout(hover);
    hover = setTimeout(() => prefetch(link), 80);
  }
});
document.addEventListener("pointerout", () => clearTimeout(hover));
document.addEventListener("focusin", ({ target }) => {
  if (target instanceof HTMLAnchorElement) prefetch(target);
});

document.addEventListener("astro:before-preparation", (event) => {
  // A modal search dialog would otherwise make the slow-navigation link inert.
  event.sourceElement?.closest<HTMLDialogElement>("dialog[open]")?.close();
  const { to, signal, loader } = event;
  event.loader = async () => {
    const status = document.getElementById("navigation-status");
    const slow = setTimeout(() => {
      const link = status?.querySelector("a");
      if (status && link) {
        link.href = to.href;
        status.hidden = false;
      }
    }, 1500);
    const reset = () => {
      clearTimeout(slow);
      document.documentElement.removeAttribute("aria-busy");
      if (status) status.hidden = true;
    };
    document.documentElement.setAttribute("aria-busy", "true");
    signal.addEventListener("abort", reset, { once: true });
    try {
      const page = !event.formData && newsPage(to);
      if (!page) return await loader();
      const html = await page;
      if (signal.aborted) return;
      if (!html) return event.preventDefault();
      const doc = new DOMParser().parseFromString(html, "text/html");
      if (!doc.querySelector('meta[name="astro-view-transitions-enabled"]') || !doc.querySelector("main")) {
        pages.delete(to.pathname);
        return event.preventDefault();
      }
      doc.querySelectorAll("noscript").forEach((el) => el.remove());
      event.newDocument = doc;
    } catch {
      // ClientRouter falls back to the original URL on a failed preparation.
      if (!signal.aborted) event.preventDefault();
    } finally {
      signal.removeEventListener("abort", reset);
      if (!signal.aborted) reset();
    }
  };
});

document.addEventListener("astro:before-swap", ({ newDocument }) => {
  const dark = document.documentElement.classList.contains("dark");
  newDocument.documentElement.classList.toggle("dark", dark);
  newDocument.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#201e1b" : "#fbf9f4");
});
document.addEventListener("astro:after-swap", prepareLinks);
prepareLinks();
