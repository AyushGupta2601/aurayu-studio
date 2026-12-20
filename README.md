# AURAYU Global Architectural Specification Studio (Full-Stack)

Full-stack web application for **AURAYU** featuring:
- **14 building material categories × 16 brands = 224 brands** stored in a real **SQLite database** (`data/aurayu.db`)
- **Zero-dependency Python backend** (`server.py`) that runs anywhere Python 3 is installed without installing extra packages
- **Production Flask backend** (`app.py`) ready for Render, Railway, or Gunicorn hosting
- **REST APIs**:
  - `GET /api/health` — Server and database status
  - `GET /api/categories` — All 14 categories and 224 brands
  - `GET /api/categories/<category_id>/brands?tier=Premium&q=...` — Filtered brand search
  - `POST /api/analyze` — Real server-side quantity analyzer across all 14 categories based on built-up area, project type, and scale
  - `POST /api/inquiries` — Saves customer specification sheets to SQLite and returns a unique Reference ID (`AUR-XXXXXXXX`)
  - `GET /api/inquiries` & `GET /api/inquiries/<ref_id>` — Retrieve saved specification sheets
  - `GET /go/call`, `GET /go/whatsapp?ref=...`, `GET /go/sms?ref=...` — Server-side 302 redirects to **+91 9014535742**
- **Modular frontend**: `templates/index.html`, `static/css/styles.css`, `static/js/app.js`, and 6 photorealistic renders in `static/renders/`

## Quick Start (Zero Installs — Works on PC, Mac, Linux & Android Termux)

```bash
python3 server.py
```
Then open `http://localhost:8000` in Chrome or any mobile/desktop browser.

To open it from your **smartphone on the same Wi-Fi**, visit `http://<your-computer-local-ip>:8000`.

## Production Deployment (Flask + Gunicorn)

```bash
pip install -r requirements.txt
gunicorn app:app --bind 0.0.0.0:8000
```

## Project Structure

- `server.py` — Built-in Python HTTP + REST API server (zero external dependencies)
- `app.py` — Flask production server with identical routes
- `database.py` — SQLite schema, seeding, BOQ quantity analyzer, and inquiry persistence
- `data/categories.json` — Seed catalog (14 categories, 224 brands)
- `templates/index.html` — Responsive frontend template
- `static/css/styles.css` — Custom styling
- `static/js/app.js` — Interactive camera zoom, brand selector, and live API client
- `static/renders/*.jpg` — 6 photorealistic architectural renders
- `requirements.txt` — Flask & Gunicorn dependencies for cloud hosting
