"""Zero-dependency Python HTTP + REST API server for AURAYU Global Architectural Studio.

Run anywhere with just Python 3 (PC, Mac, Linux, or Android Termux):
    python3 server.py
Then open http://localhost:8000 in your phone or desktop browser.
"""

import json
import mimetypes
import os
import urllib.parse
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import database

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TEMPLATES_DIR = os.path.join(BASE_DIR, "templates")
STATIC_DIR = os.path.join(BASE_DIR, "static")

HOST = os.environ.get("AURAYU_HOST", "0.0.0.0")
PORT = int(os.environ.get("AURAYU_PORT", "8000"))


class AurayuHandler(BaseHTTPRequestHandler):
    server_version = "AURAYUServer/1.0"

    def _send_json(self, payload, status=HTTPStatus.OK):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(raw)

    def _send_redirect(self, location: str):
        self.send_response(HTTPStatus.FOUND)
        self.send_header("Location", location)
        self.end_headers()

    def _serve_file(self, path: str):
        if not os.path.isfile(path):
            self._send_json({"error": "Not found"}, HTTPStatus.NOT_FOUND)
            return
        mime, _ = mimetypes.guess_type(path)
        mime = mime or "application/octet-stream"
        with open(path, "rb") as f:
            data = f.read()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):
        self.send_response(HTTPStatus.NO_CONTENT)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        route = parsed.path.rstrip("/") or "/"
        qs = urllib.parse.parse_qs(parsed.query)

        # Health check
        if route == "/api/health":
            counts = database.init_db()
            return self._send_json(
                {
                    "status": "ok",
                    "brand": "AURAYU",
                    "phone": database.PHONE_RAW,
                    "db": counts,
                }
            )

        # All 14 categories with 224 brands
        if route == "/api/categories":
            return self._send_json(
                {
                    "phone": database.PHONE_RAW,
                    "phone_display": database.PHONE_DISPLAY,
                    "categories": database.list_categories(),
                }
            )

        # Brands filtered by category
        if route.startswith("/api/categories/") and route.endswith("/brands"):
            cat_id = route.split("/")[3]
            tier = qs.get("tier", [None])[0]
            search = qs.get("q", [None])[0]
            brands = database.list_brands_for_category(cat_id, tier=tier, search=search)
            return self._send_json({"category_id": cat_id, "count": len(brands), "brands": brands})

        # Saved inquiries list / single lookup
        if route == "/api/inquiries":
            return self._send_json({"inquiries": database.list_inquiries()})
        if route.startswith("/api/inquiries/"):
            ref_id = route.split("/")[3]
            inq = database.get_inquiry(ref_id)
            if not inq:
                return self._send_json({"error": "Inquiry not found"}, HTTPStatus.NOT_FOUND)
            return self._send_json(inq)

        # Server-side native app redirect routes (Call / WhatsApp / SMS)
        if route == "/go/call":
            return self._send_redirect(f"tel:{database.PHONE_RAW}")
        if route == "/go/whatsapp":
            ref_id = qs.get("ref", [None])[0]
            text = qs.get("text", [None])[0]
            if ref_id:
                inq = database.get_inquiry(ref_id)
                if inq:
                    text = inq["brief_text"]
            target = f"https://wa.me/{database.PHONE_DIGITS}"
            if text:
                target += f"?text={urllib.parse.quote(text)}"
            return self._send_redirect(target)
        if route == "/go/sms":
            ref_id = qs.get("ref", [None])[0]
            text = qs.get("text", [None])[0]
            if ref_id:
                inq = database.get_inquiry(ref_id)
                if inq:
                    text = inq["brief_text"]
            target = f"sms:{database.PHONE_RAW}"
            if text:
                target += f"?body={urllib.parse.quote(text)}"
            return self._send_redirect(target)

        # Static assets
        if route.startswith("/static/"):
            rel = route[len("/static/"):]
            full_path = os.path.normpath(os.path.join(STATIC_DIR, rel))
            if not full_path.startswith(STATIC_DIR):
                return self._send_json({"error": "Forbidden"}, HTTPStatus.FORBIDDEN)
            return self._serve_file(full_path)

        # Index SPA
        if route in ("/", "/index.html"):
            return self._serve_file(os.path.join(TEMPLATES_DIR, "index.html"))

        return self._send_json({"error": "Not found"}, HTTPStatus.NOT_FOUND)

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        route = parsed.path.rstrip("/")
        length = int(self.headers.get("Content-Length", "0"))
        try:
            body = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
        except Exception:
            return self._send_json({"error": "Invalid JSON body"}, HTTPStatus.BAD_REQUEST)

        # Server-side area & quantity analyzer
        if route == "/api/analyze":
            try:
                area = float(body.get("area_sqft", 4200))
                ptype = str(body.get("project_type", "villa"))
                scale = str(body.get("scale", "Luxury"))
                res = database.calculate_quantities(area, ptype, scale)
                return self._send_json(res)
            except Exception as exc:
                return self._send_json({"error": str(exc)}, HTTPStatus.BAD_REQUEST)

        # Save specification inquiry & return dispatch URLs
        if route == "/api/inquiries":
            try:
                saved = database.save_inquiry(body)
                return self._send_json(saved, HTTPStatus.CREATED)
            except Exception as exc:
                return self._send_json({"error": str(exc)}, HTTPStatus.BAD_REQUEST)

        return self._send_json({"error": "Not found"}, HTTPStatus.NOT_FOUND)

    def log_message(self, format, *args):
        print(f"[AURAYU] {self.address_string()} - {format % args}")


def main():
    counts = database.init_db()
    print(f"AURAYU SQLite DB initialized: {counts['categories']} categories, {counts['brands']} brands")
    print(f"Serving AURAYU Full-Stack Studio on http://localhost:{PORT}")
    print(f"On the same Wi-Fi, open from your smartphone using your PC's local IP on port {PORT}")
    httpd = ThreadingHTTPServer((HOST, PORT), AurayuHandler)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down AURAYU server.")
        httpd.server_close()


if __name__ == "__main__":
    main()
