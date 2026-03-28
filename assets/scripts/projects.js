document.addEventListener("DOMContentLoaded", () => {
  const { withBase } = window.siteUtils;
  const grid = document.querySelector("#project-grid");

  grid.innerHTML = window.siteData.projects
    .map((item, index) => {
      const compactImageClass = item.slug === "class-audio" ? "project-card--compact-image" : "";

      return `
        <article class="project-card ${compactImageClass}">
          <div class="project-card__topline">
            <p class="project-card__meta">0${index + 1} · ${item.period}</p>
            <span class="project-card__badge">${item.role}</span>
          </div>
          <img class="project-card__image" src="${withBase(item.image)}" alt="${item.name} 项目配图">
          <h2>${item.name}</h2>
          <p class="project-card__hook">${item.hook}</p>
          <p><strong>${item.subtitle}</strong></p>
          <p>${item.summary}</p>
          <p><strong>项目价值：</strong>${item.value}</p>
          <p><a href="${item.githubUrl}" target="_blank" rel="noreferrer">查看 GitHub</a></p>
        </article>
      `;
    })
    .join("");
});
