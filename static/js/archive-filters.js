(() => {
  const archive = document.querySelector(".topic-archive");
  const list = archive.querySelector("#archive-cards");
  const extra = archive.querySelector("#archive-extra-cards");
  const controls = archive.querySelectorAll("[data-topic-filter]");
  const pagination = archive.querySelector(".page-footer");
  const status = archive.querySelector(".archive-status");
  const originalCards = new Set(list.children);
  let cards;

  for (const control of controls) {
    control.addEventListener("click", event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      const topic = control.dataset.topicFilter;
      const firstFilter = !cards;
      if (firstFilter) {
        cards = [...originalCards];
        if (extra) {
          cards.push(...extra.content.children);
          cards.sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order));
        }
      }

      let count = 0;
      let previousDay;
      for (const card of cards) {
        card.hidden = topic ? !card.dataset.topics.split(" ").includes(topic) : !originalCards.has(card);
        if (card.hidden) continue;
        count += 1;

        const date = card.querySelector(":scope > .archive-date");
        if (date) date.hidden = date.dateTime === previousDay;
        previousDay = date?.dateTime;
      }
      if (firstFilter && extra) list.replaceChildren(...cards);
      if (pagination) pagination.hidden = Boolean(topic);

      for (const link of controls) link.removeAttribute("aria-current");
      control.setAttribute("aria-current", topic ? "true" : "page");
      const label = count === 1 ? (archive.dataset.itemSingular || "conteúdo") : (archive.dataset.itemPlural || "conteúdos");
      status.textContent = topic ? `${count} ${label} em ${control.textContent.trim()}` : "";
    });
  }
})();
