#!/usr/bin/env python3
"""Serve the game on the local network, to try it on a phone: python3 tools/serve.py [port]

Only the game's own files are served: the project folder also holds API keys, which a plain
`python3 -m http.server` would show to everyone on the Wi-Fi. Ranges are supported, because
Safari won't play sound without them.
"""
import re
import socket
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ("secret", "return", "music")   # the later games and the music page, each a page in its own folder
PUBLIC = ("css", "js", "assets", *PAGES)


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def send_head(self):
        raise NotImplementedError   # everything goes through reply()

    def do_GET(self):
        self.reply(True)

    def do_HEAD(self):
        self.reply(False)

    def reply(self, body):
        # translate_path decodes the address and drops any "..": resolve() then follows links
        path = Path(self.translate_path(self.path)).resolve()
        if path in (ROOT, *(ROOT / page for page in PAGES)):
            path = path / "index.html"
        inside = path.relative_to(ROOT).parts if path.is_relative_to(ROOT) else ()
        allowed = inside == ("index.html",) or inside and inside[0] in PUBLIC and not any(p.startswith(".") for p in inside)
        if not allowed or not path.is_file():
            self.send_error(404)
            return
        data = path.read_bytes()
        start, end = 0, len(data) - 1
        wanted = re.fullmatch(r"bytes=(\d+)-(\d*)", self.headers.get("Range", ""))
        if wanted and int(wanted[1]) < len(data):
            start, end = int(wanted[1]), min(int(wanted[2] or end), end)
            self.send_response(206)
            self.send_header("Content-Range", f"bytes {start}-{end}/{len(data)}")
        else:
            self.send_response(200)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Content-Length", str(max(0, end - start + 1)))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-store")   # always the latest version
        self.end_headers()
        if body:
            self.wfile.write(data[start:end + 1])

    def log_message(self, *args):
        pass


def address():
    """This machine's address on the local network (connecting a UDP socket sends nothing)."""
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
        try:
            s.connect(("192.168.0.1", 9))
            return s.getsockname()[0]
        except OSError:
            return "localhost"


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    server = ThreadingHTTPServer(("", port), lambda *a: Handler(*a, directory=str(ROOT)))
    print(f"On a phone on the same Wi-Fi, open http://{address()}:{port}   (Ctrl-C stops it)", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
