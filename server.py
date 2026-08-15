#!/usr/bin/env python3
"""Serve the built VitePress site with clean URLs and a health endpoint."""

from __future__ import annotations

import argparse
import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


class SiteHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".mjs": "text/javascript", ".svg": "image/svg+xml"}

    def do_GET(self) -> None:  # noqa: N802
        if urlsplit(self.path).path == "/healthz":
            payload = json.dumps({"status": "ok", "site": "civil-service-math-atlas"}).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        super().do_GET()

    def send_head(self):
        original = self.path
        requested = urlsplit(original).path
        if requested != "/" and not Path(requested).suffix:
            candidate = Path(self.directory) / f"{requested.lstrip('/')}.html"
            if candidate.is_file():
                self.path = f"{requested}.html"
        try:
            return super().send_head()
        finally:
            self.path = original

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        super().end_headers()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="0.0.0.0")
    parser.add_argument("--port", type=int, default=55555)
    parser.add_argument("--root", type=Path, default=Path(__file__).parent / "docs" / ".vitepress" / "dist")
    args = parser.parse_args()
    root = args.root.resolve()
    if not (root / "index.html").is_file():
        raise SystemExit("Site build not found; run npm run docs:build first.")
    handler = lambda *items, **kwargs: SiteHandler(*items, directory=str(root), **kwargs)  # noqa: E731
    server = ThreadingHTTPServer((args.host, args.port), handler)
    print(f"Civil Service Math Atlas serving on port {args.port}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
