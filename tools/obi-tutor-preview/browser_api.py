"""Use the original API with in-memory requests in the browser worker."""

import json
from io import BytesIO
from os import environ
from threading import Lock

from obi_tutor.api import Handler, ServidorTutor
from obi_tutor.dominio import Dominio
from obi_tutor.services.gemini import VARIAVEL_CHAVE


class BrowserSessions:
    nova_sessao = ServidorTutor.nova_sessao
    buscar_sessao = ServidorTutor.buscar_sessao

    def __init__(self):
        self.dominio = Dominio()
        self.catalogo = self.dominio.catalogo_publico()
        self.sessoes = {}
        self.lock = Lock()


class BrowserRequest(Handler):
    def __init__(self, server, path, session_id, body):
        payload = body.encode("utf-8")
        self.server = server
        self.path = path
        self.headers = {"X-Study-Session": session_id, "Content-Length": str(len(payload))}
        self.rfile = BytesIO(payload)

    def _json(self, status, dados):
        self.response = json.dumps({"status": status, "body": dados}, ensure_ascii=False)


environ[VARIAVEL_CHAVE] = ""
sessions = BrowserSessions()


def dispatch(path, method, session_id, body):
    request = BrowserRequest(sessions, path, session_id, body)
    if method == "POST":
        request.do_POST()
    elif method == "DELETE":
        request.do_DELETE()
    else:
        request._json(405, {"error": "Método não permitido."})
    return request.response
