(() => {
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");
  const status = document.getElementById("search-status");
  if (!input || !results || !status) return;

  let timeout;

  function announceResults() {
    clearTimeout(timeout);
    const count = results.childElementCount;
    const label = count === 1 ? "resultado exibido" : "resultados exibidos";
    const message = input.value.trim() ? `${count} ${label}` : "";
    if (status.textContent !== message) {
      status.textContent = message;
    }
  }

  // Wait for the PaperMod debounce when the results stay empty.
  input.addEventListener("input", () => {
    clearTimeout(timeout);
    timeout = setTimeout(announceResults, 300);
  });
  input.addEventListener("search", announceResults);
  input.addEventListener("keyup", event => {
    if (event.key === "Escape") announceResults();
  });
  new MutationObserver(announceResults).observe(results, { childList: true });

  const dialog = document.getElementById("search-dialog");
  const trigger = document.querySelector("[data-open-search]");
  if (!trigger || !dialog?.showModal) return;

  let script;
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    dialog.showModal();
    if (!input.disabled) {
      input.focus();
      return;
    }
    if (script) return;

    status.textContent = "Carregando a busca…";
    script = document.createElement("script");
    script.src = dialog.dataset.script;
    script.integrity = dialog.dataset.integrity;
    script.addEventListener("load", () => { status.textContent = ""; }, { once: true });
    script.addEventListener("error", () => {
      const fallback = document.createElement("a");
      fallback.href = trigger.href;
      fallback.textContent = "Abrir a página de busca";
      status.replaceChildren("A busca não pôde ser carregada. ", fallback);
      script.remove();
      script = null;
    }, { once: true });
    document.head.append(script);
  });
})();
