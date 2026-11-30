let worker: Worker | undefined;
let nextRequest = 0;
const pending = new Map<
  number,
  { resolve: (response: Response) => void; reject: (error: Error) => void }
>();

export function browserRequest(path: string, { method, headers, body }: RequestInit) {
  if (!worker) {
    const runtime = new Worker(new URL("./tutor.worker.ts", import.meta.url), { type: "module" });
    runtime.onmessage = ({ data }) => {
      const request = pending.get(data.id);
      if (!request) return;
      pending.delete(data.id);
      if (data.error) request.reject(new Error(data.error));
      else request.resolve(Response.json(data.body, { status: data.status }));
    };
    runtime.onerror = () => {
      for (const request of pending.values())
        request.reject(new Error("Falha ao carregar o tutor."));
      pending.clear();
      runtime.terminate();
      worker = undefined;
    };
    worker = runtime;
  }

  const runtime = worker;
  return new Promise<Response>((resolve, reject) => {
    const id = ++nextRequest;
    pending.set(id, { resolve, reject });
    runtime.postMessage({
      id,
      path,
      method,
      sessionId: new Headers(headers).get("X-Study-Session"),
      body: body ?? "",
    });
  });
}
