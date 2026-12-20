"""Flask production backend for AURAYU Global Architectural Studio.

Deploy with Gunicorn: gunicorn app:app
Or run locally:       python3 app.py
"""

import urllib.parse
from flask import Flask, jsonify, redirect, render_template, request

import database

app = Flask(__name__, template_folder="templates", static_folder="static")
database.init_db()


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "brand": "AURAYU", "phone": database.PHONE_RAW})


@app.route("/api/categories")
def categories():
    return jsonify(
        {
            "phone": database.PHONE_RAW,
            "phone_display": database.PHONE_DISPLAY,
            "categories": database.list_categories(),
        }
    )


@app.route("/api/categories/<cat_id>/brands")
def category_brands(cat_id):
    tier = request.args.get("tier")
    q = request.args.get("q")
    brands = database.list_brands_for_category(cat_id, tier=tier, search=q)
    return jsonify({"category_id": cat_id, "count": len(brands), "brands": brands})


@app.route("/api/analyze", methods=["POST"])
def analyze():
    body = request.get_json(silent=True) or {}
    area = float(body.get("area_sqft", 4200))
    ptype = str(body.get("project_type", "villa"))
    scale = str(body.get("scale", "Luxury"))
    return jsonify(database.calculate_quantities(area, ptype, scale))


@app.route("/api/inquiries", methods=["GET", "POST"])
def inquiries():
    if request.method == "POST":
        body = request.get_json(silent=True) or {}
        saved = database.save_inquiry(body)
        return jsonify(saved), 201
    return jsonify({"inquiries": database.list_inquiries()})


@app.route("/api/inquiries/<ref_id>")
def inquiry_detail(ref_id):
    inq = database.get_inquiry(ref_id)
    if not inq:
        return jsonify({"error": "Inquiry not found"}), 404
    return jsonify(inq)


@app.route("/go/call")
def go_call():
    return redirect(f"tel:{database.PHONE_RAW}", code=302)


@app.route("/go/whatsapp")
def go_whatsapp():
    ref_id = request.args.get("ref")
    text = request.args.get("text")
    if ref_id:
        inq = database.get_inquiry(ref_id)
        if inq:
            text = inq["brief_text"]
    url = f"https://wa.me/{database.PHONE_DIGITS}"
    if text:
        url += f"?text={urllib.parse.quote(text)}"
    return redirect(url, code=302)


@app.route("/go/sms")
def go_sms():
    ref_id = request.args.get("ref")
    text = request.args.get("text")
    if ref_id:
        inq = database.get_inquiry(ref_id)
        if inq:
            text = inq["brief_text"]
    url = f"sms:{database.PHONE_RAW}"
    if text:
        url += f"?body={urllib.parse.quote(text)}"
    return redirect(url, code=302)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
