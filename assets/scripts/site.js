(function () {
  const pathname = window.location.pathname;
  const segments = pathname.split("/").filter(Boolean);
  const isGithubProject = window.location.hostname.endsWith("github.io") && segments.length > 0;
  const basePrefix = isGithubProject ? `/${segments[0]}` : "";

  function withBase(path) {
    const normalized = String(path || "").replace(/^\/+/, "");
    return normalized ? `${basePrefix}/${normalized}` : `${basePrefix}/`;
  }

  function setActiveNav() {
    const page = document.body.dataset.page;
    document.querySelectorAll("[data-site-link]").forEach((link) => {
      const linkPage = link.getAttribute("data-site-link");
      link.classList.toggle("is-active", linkPage === page);
      link.setAttribute("href", withBase(`${linkPage}/`));
    });
  }

  function setHomeLink() {
    const homeLink = document.querySelector("[data-site-home]");
    if (homeLink) {
      homeLink.setAttribute("href", withBase(""));
    }
  }

  window.siteUtils = {
    withBase
  };

  document.addEventListener("DOMContentLoaded", () => {
    setHomeLink();
    setActiveNav();
    document.body.classList.add("is-ready");
  });
})();
