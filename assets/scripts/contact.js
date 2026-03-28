document.addEventListener("DOMContentLoaded", () => {
  const contact = window.siteData.contact;
  const grid = document.querySelector("#contact-grid");
  const items = [
    {
      title: "邮箱",
      value: contact.email,
      description: "最稳妥的正式联系入口。"
    },
    {
      title: "电话 / 微信",
      value: contact.phone,
      description: contact.wechatHint
    },
    {
      title: "GitHub",
      value: contact.githubLabel,
      href: contact.githubUrl,
      description: "想先看项目和代码，可以直接从这里进入。"
    }
  ];

  grid.innerHTML = items
    .map((item) => `
      <article class="contact-card">
        <p class="nav-card__meta">${item.title}</p>
        <h2 class="contact-card__value">${item.value}</h2>
        <p>${item.description}</p>
        ${
          item.href
            ? `<p class="contact-card__action"><a href="${item.href}" ${item.href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>立即前往</a></p>`
            : ""
        }
      </article>
    `)
    .join("");
});
