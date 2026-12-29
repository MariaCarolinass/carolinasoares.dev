const pdfjsBase = "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/";

export async function loadPdfDocument(url) {
  const pdfjs = await import(pdfjsBase + "legacy/build/pdf.min.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = pdfjsBase + "legacy/build/pdf.worker.min.mjs";

  return pdfjs.getDocument({
    url,
    cMapUrl: pdfjsBase + "cmaps/",
    cMapPacked: true,
    standardFontDataUrl: pdfjsBase + "standard_fonts/",
    wasmUrl: pdfjsBase + "wasm/",
    disableAutoFetch: true,
    disableStream: true
  }).promise;
}
