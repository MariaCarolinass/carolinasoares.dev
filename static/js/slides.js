const pdfjsBase = "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/";
const stage = document.getElementById("slides-stage");
const message = document.getElementById("slides-message");
const slideText = document.getElementById("slide-text");
const controls = document.getElementById("slides-controls");
const previous = document.getElementById("slide-previous");
const next = document.getElementById("slide-next");
const counter = document.getElementById("slide-number");
const fullscreen = document.getElementById("slides-fullscreen");

function showMessage(text) {
  message.textContent = text;
  message.hidden = !text;
}

async function startPresentation() {
  showMessage("Carregando apresentação…");
  const pdfjs = await import(pdfjsBase + "legacy/build/pdf.min.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = pdfjsBase + "legacy/build/pdf.worker.min.mjs";

  const pdf = await pdfjs.getDocument({
    url: document.getElementById("slides-pdf").href,
    cMapUrl: pdfjsBase + "cmaps/",
    cMapPacked: true,
    standardFontDataUrl: pdfjsBase + "standard_fonts/",
    wasmUrl: pdfjsBase + "wasm/",
    disableAutoFetch: true,
    disableStream: true
  }).promise;

  let pageNumber;
  let canvas;
  let renderTask;
  let renderVersion = 0;

  async function renderSlide() {
    const version = ++renderVersion;
    const number = pageNumber;
    renderTask?.cancel();
    try {
      const page = await pdf.getPage(number);
      if (version !== renderVersion || !stage.clientWidth || !stage.clientHeight) return;

      const original = page.getViewport({ scale: 1 });
      const scale = Math.min(stage.clientWidth / original.width, stage.clientHeight / original.height);
      const viewport = page.getViewport({ scale });
      const density = Math.min(window.devicePixelRatio || 1, 2);
      const replacement = document.createElement("canvas");
      replacement.setAttribute("role", "img");
      replacement.setAttribute("aria-label", `Slide ${number} de ${pdf.numPages}`);
      replacement.setAttribute("aria-describedby", slideText.id);
      replacement.width = Math.ceil(viewport.width * density);
      replacement.height = Math.ceil(viewport.height * density);
      replacement.style.width = `${viewport.width}px`;
      replacement.style.height = `${viewport.height}px`;

      renderTask = page.render({ canvas: replacement, viewport, transform: [density, 0, 0, density, 0, 0] });
      await renderTask.promise;
      if (version !== renderVersion) return;

      if (canvas) canvas.replaceWith(replacement);
      else stage.append(replacement);
      canvas = replacement;
      showMessage("");
      slideText.textContent = "";

      const text = await page.getTextContent().catch(() => null);
      if (text && version === renderVersion) {
        slideText.textContent = text.items.map(item => `${item.str ?? ""}${item.hasEOL ? "\n" : " "}`).join("").trim();
      }
    } catch (error) {
      if (version !== renderVersion) return;
      canvas?.remove();
      canvas = null;
      slideText.textContent = "";
      showMessage("Não foi possível exibir este slide. Você pode baixar o PDF.");
      console.error(error);
    }
  }

  function goToSlide(number) {
    const bounded = Math.max(1, Math.min(pdf.numPages, number));
    if (bounded === pageNumber) return;
    pageNumber = bounded;
    history.replaceState(null, "", `#slide=${pageNumber}`);
    counter.textContent = `${pageNumber} / ${pdf.numPages}`;
    previous.disabled = pageNumber === 1;
    next.disabled = pageNumber === pdf.numPages;
    renderSlide();
  }

  function readSlideFromURL() {
    const match = location.hash.match(/^#slide=(\d+)$/);
    goToSlide(match ? Number(match[1]) : 1);
  }

  previous.addEventListener("click", () => goToSlide(pageNumber - 1));
  next.addEventListener("click", () => goToSlide(pageNumber + 1));
  window.addEventListener("hashchange", readSlideFromURL);
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === " " && event.target.closest("button, a")) return;
    const destinations = {
      ArrowLeft: pageNumber - 1, PageUp: pageNumber - 1, Home: 1,
      ArrowRight: pageNumber + 1, PageDown: pageNumber + 1, End: pdf.numPages,
      " ": pageNumber + (event.shiftKey ? -1 : 1)
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    goToSlide(destinations[event.key]);
  });

  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        showMessage("O navegador recusou a tela cheia.");
      }
    });
    document.addEventListener("fullscreenchange", () => {
      fullscreen.textContent = document.fullscreenElement ? "Sair da tela cheia" : "Tela cheia";
    });
  }

  controls.hidden = false;
  readSlideFromURL();
  new ResizeObserver(renderSlide).observe(stage);
}

startPresentation().catch(error => {
  showMessage("Não foi possível carregar a apresentação. Você pode baixar o PDF.");
  console.error(error);
});
