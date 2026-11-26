from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import sqlite3
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
DB_PATH = ROOT / "quantum_lab.sqlite3"
HOST = "127.0.0.1"
PORT = 8000


def init_db():
    with sqlite3.connect(DB_PATH) as connection:
        connection.execute(
            """CREATE TABLE IF NOT EXISTS visits (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                visited_at TEXT NOT NULL,
                path TEXT NOT NULL
            )"""
        )
        connection.commit()


class QuantumHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_json(self, payload, status=200):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/health":
            with sqlite3.connect(DB_PATH) as connection:
                visits = connection.execute("SELECT COUNT(*) FROM visits").fetchone()[0]
            self.send_json({"status": "ok", "visits": visits})
            return
        super().do_GET()

    def do_POST(self):
        if self.path != "/api/visit":
            self.send_json({"error": "Route inconnue"}, 404)
            return
        with sqlite3.connect(DB_PATH) as connection:
            connection.execute(
                "INSERT INTO visits (visited_at, path) VALUES (?, ?)",
                (datetime.now(timezone.utc).isoformat(), self.headers.get("Referer", "/")),
            )
            connection.commit()
        self.send_json({"saved": True})


if __name__ == "__main__":
    init_db()
    print(f"Quantum Lab: http://{HOST}:{PORT}/index.html")
    print(f"SQLite: {DB_PATH}")
    ThreadingHTTPServer((HOST, PORT), QuantumHandler).serve_forever()
