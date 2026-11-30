async function startTutor() {
  const base = new URL(import.meta.env.BASE_URL, self.location.origin);
  const indexURL = new URL("python/", base).href;
  const runtimeURL = new URL("pyodide.mjs", indexURL).href;
  const [{ loadPyodide }, response] = await Promise.all([
    import(/* @vite-ignore */ runtimeURL),
    fetch(new URL("tutor.zip", base)),
  ]);
  if (!response.ok) throw new Error("Falha ao carregar os arquivos do tutor.");
  const python = await loadPyodide({ indexURL });
  python.unpackArchive(await response.arrayBuffer(), "zip");
  return python.runPython("from browser_api import dispatch\ndispatch");
}

let tutor: ReturnType<typeof startTutor> | undefined;

self.onmessage = async ({ data: { id, path, method, sessionId, body } }) => {
  try {
    tutor ??= startTutor().catch((error) => {
      tutor = undefined;
      throw error;
    });
    const dispatch = await tutor;
    self.postMessage({ id, ...JSON.parse(dispatch(path, method, sessionId, body)) });
  } catch (error) {
    self.postMessage({ id, error: String(error) });
  }
};
