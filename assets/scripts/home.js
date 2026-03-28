document.addEventListener("DOMContentLoaded", () => {
  const { profile, vision, homeNav, focusAreas, signalStats } = window.siteData;
  const { withBase } = window.siteUtils;

  const avatar = document.querySelector("[data-profile-avatar]");
  const name = document.querySelector("[data-profile-name]");
  const educationList = document.querySelector("#education-list");
  const tagline = document.querySelector("[data-profile-tagline]");
  const intro = document.querySelector("[data-profile-intro]");
  const status = document.querySelector("[data-profile-status]");
  const wechatImage = document.querySelector("[data-wechat-image]");
  const wechatTitle = document.querySelector("[data-wechat-title]");
  const wechatSubtitle = document.querySelector("[data-wechat-subtitle]");
  const wechatLink = document.querySelector("[data-wechat-link]");
  const focusList = document.querySelector("#focus-list");
  const signalStatList = document.querySelector("#signal-stat-list");
  const visionList = document.querySelector("#vision-list");
  const homeNavList = document.querySelector("#home-nav-list");

  avatar.src = withBase(profile.avatar);
  name.textContent = profile.name;
  educationList.innerHTML = profile.education
    .map((item) => `
      <div class="education-item">
        <p class="education-item__degree">${item.degree}</p>
        <div class="education-item__body">
          <p class="education-item__title">${item.school} · ${item.major}</p>
          <p class="education-item__period">${item.period}</p>
        </div>
      </div>
    `)
    .join("");
  tagline.textContent = profile.tagline;
  intro.textContent = profile.intro;
  status.textContent = profile.status;

  wechatImage.src = withBase(profile.wechatChannel.image);
  wechatTitle.textContent = profile.wechatChannel.title;
  wechatSubtitle.textContent = profile.wechatChannel.subtitle;
  wechatLink.href = profile.wechatChannel.articleUrl;

  focusList.innerHTML = focusAreas
    .map((item) => `<li>${item}</li>`)
    .join("");

  signalStatList.innerHTML = signalStats
    .map((item) => `
      <article class="signal-stat">
        <p class="signal-stat__value">${item.value}</p>
        <p class="signal-stat__label">${item.label}</p>
      </article>
    `)
    .join("");

  visionList.innerHTML = vision
    .map((item, index) => `
      <li>
        <span class="vision-list__index">0${index + 1}</span>
        <p>${item}</p>
      </li>
    `)
    .join("");

  homeNavList.innerHTML = homeNav
    .map((item, index) => `
      <a class="nav-card" href="${withBase(item.href)}">
        <p class="nav-card__meta">0${index + 1} / Open Page</p>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <span class="nav-card__cta">进入页面</span>
      </a>
    `)
    .join("");
});
