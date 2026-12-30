import { loadPdfDocument } from "./pdf-document.js";

const viewer = document.querySelector(".lesson-pdf");
const stage = viewer.querySelector(".lesson-pdf-page");
const controls = viewer.querySelector(".lesson-pdf-controls");
const previous = controls.querySelector('[data-step="-1"]');
const next = controls.querySelector('[data-step="1"]');
const counter = viewer.querySelector(".lesson-pdf-counter");
const message = viewer.querySelector(".lesson-pdf-message");
const description = viewer.querySelector(".lesson-pdf-text");
const pdfLink = viewer.querySelector(".lesson-pdf-link");

let pdf;
let pageNumber = 1;
let loading = false;

async function turnPage(step) {
  if (loading) return;
  loading = true;
  message.textContent = "Carregando página…";
  message.hidden = false;
  stage.setAttribute("aria-busy", "true");

  try {
    pdf ??= await loadPdfDocument(pdfLink.href);
    const number = Math.max(1, Math.min(pdf.numPages, pageNumber + step));

    if (number !== pageNumber) {
      const page = await pdf.getPage(number);
      const original = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: 1152 / original.width });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `Página ${number} de ${pdf.numPages}`);

      await page.render({ canvas, viewport }).promise;
      const text = await page.getTextContent().catch(() => null);
      description.textContent = text?.items.map(item => `${item.str ?? ""}${item.hasEOL ? "\n" : " "}`).join("").trim() ?? "";
      if (description.textContent) canvas.setAttribute("aria-describedby", description.id);
      stage.replaceChildren(canvas);
      pageNumber = number;
    }

    counter.textContent = `Página ${pageNumber} de ${pdf.numPages}`;
    previous.disabled = pageNumber === 1;
    next.disabled = pageNumber === pdf.numPages;
    message.hidden = true;
  } catch {
    message.textContent = "Não foi possível carregar a página. Você pode abrir o PDF completo.";
  } finally {
    loading = false;
    stage.removeAttribute("aria-busy");
  }
}

previous.addEventListener("click", () => turnPage(-1));
next.addEventListener("click", () => turnPage(1));
controls.hidden = false;
