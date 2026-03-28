document.addEventListener("DOMContentLoaded", () => {
  const list = document.querySelector("#experience-list");

  list.innerHTML = window.siteData.experience
    .map((item, index) => `
      <article class="timeline-card">
        <div class="timeline-card__topline">
          <p class="timeline-card__meta">0${index + 1} · ${item.org}</p>
          <span class="timeline-card__keyword">${item.keyword}</span>
        </div>
        <h2>${item.title}</h2>
        <p class="timeline-card__role">${item.role} · ${item.period}</p>
        <p>${item.summary}</p>
        <ul>
          ${item.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
        </ul>
      </article>
    `)
    .join("");
});
