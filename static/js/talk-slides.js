(() => {
  const dialog = document.querySelector(".slides-dialog");
  const screen = dialog.querySelector(".slides-screen");
  const title = dialog.querySelector("#slides-title");
  const download = dialog.querySelector(".slides-download");
  const stage = dialog.querySelector(".slides-stage");

  if (!document.fullscreenEnabled || !screen.requestFullscreen || !dialog.showModal || navigator.pdfViewerEnabled === false) {
    return;
  }

  let fullscreen = false;
  for (const link of document.querySelectorAll("[data-slide-title]")) {
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      const pdf = new URL(link.href);
      pdf.hash = "";
      title.textContent = link.dataset.slideTitle;
      download.href = pdf.href;
      const frame = document.createElement("iframe");
      frame.title = title.textContent;
      frame.src = pdf.href + "#view=Fit&toolbar=0&navpanes=0";
      stage.replaceChildren(frame);

      dialog.showModal();
      screen.requestFullscreen().catch(() => {
        // Se o navegador recusar, o visualizador continua ocupando a aba.
      });
    });
  }

  document.addEventListener("fullscreenchange", () => {
    const active = document.fullscreenElement === screen;
    if (fullscreen && !active && dialog.open) dialog.close();
    fullscreen = active;
  });

  dialog.addEventListener("close", () => {
    stage.replaceChildren();
    if (document.fullscreenElement === screen) document.exitFullscreen().catch(() => {});
  });
})();
