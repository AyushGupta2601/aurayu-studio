"""SQLite persistence and server-side BOQ quantity analyzer for AURAYU Global Studio."""

import json
import math
import os
import sqlite3
import uuid
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "data", "aurayu.db")
SEED_PATH = os.path.join(BASE_DIR, "data", "categories.json")

PHONE_RAW = "+919014535742"
PHONE_DIGITS = "919014535742"
PHONE_DISPLAY = "+91 90145 35742"


def get_conn(db_path: str = DB_PATH) -> sqlite3.Connection:
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db(db_path: str = DB_PATH, seed_path: str = SEED_PATH) -> Dict[str, int]:
    """Create schema if missing and seed all 14 categories and 224 brands."""
    os.makedirs(os.path.dirname(db_path), exist_ok=True)
    with get_conn(db_path) as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS categories (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                short_name TEXT NOT NULL,
                sort_order INTEGER NOT NULL,
                icon TEXT DEFAULT '',
                description TEXT DEFAULT ''
            );

            CREATE TABLE IF NOT EXISTS brands (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                category_id TEXT NOT NULL,
                name TEXT NOT NULL,
                tier TEXT NOT NULL,
                color_primary TEXT NOT NULL,
                color_secondary TEXT NOT NULL,
                shape TEXT NOT NULL,
                origin TEXT NOT NULL,
                tech_summary TEXT NOT NULL,
                kind TEXT DEFAULT '',
                UNIQUE(category_id, name),
                FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS inquiries (
                ref_id TEXT PRIMARY KEY,
                project_name TEXT NOT NULL,
                project_type TEXT NOT NULL,
                scale TEXT NOT NULL,
                climate TEXT NOT NULL,
                area_sqft REAL NOT NULL,
                selections_json TEXT NOT NULL,
                quantities_json TEXT NOT NULL,
                brief_text TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            """
        )

        cat_count = conn.execute("SELECT COUNT(*) FROM categories").fetchone()[0]
        if cat_count == 0 and os.path.exists(seed_path):
            with open(seed_path, "r", encoding="utf-8") as f:
                seed = json.load(f)
            for idx, cat in enumerate(seed.get("categories", []), start=1):
                conn.execute(
                    """
                    INSERT OR IGNORE INTO categories (id, name, short_name, sort_order, icon, description)
                    VALUES (?, ?, ?, ?, ?, ?)
                    """,
                    (
                        cat["id"],
                        cat["name"],
                        cat.get("short", cat["name"]),
                        idx,
                        cat.get("icon", ""),
                        cat.get("desc", ""),
                    ),
                )
                for b in cat.get("brands", []):
                    # Each brand tuple: [name, tier, c1, c2, shape, origin, tech, kind?]
                    conn.execute(
                        """
                        INSERT OR IGNORE INTO brands
                        (category_id, name, tier, color_primary, color_secondary, shape, origin, tech_summary, kind)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            cat["id"],
                            b[0],
                            b[1],
                            b[2],
                            b[3],
                            b[4],
                            b[5],
                            b[6],
                            b[7] if len(b) > 7 else "",
                        ),
                    )
            conn.commit()

        cats = conn.execute("SELECT COUNT(*) FROM categories").fetchone()[0]
        brands = conn.execute("SELECT COUNT(*) FROM brands").fetchone()[0]
        return {"categories": cats, "brands": brands}


def list_categories(db_path: str = DB_PATH) -> List[Dict[str, Any]]:
    with get_conn(db_path) as conn:
        rows = conn.execute(
            "SELECT id, name, short_name, sort_order, icon, description FROM categories ORDER BY sort_order"
        ).fetchall()
        result = []
        for r in rows:
            brands = conn.execute(
                """
                SELECT name, tier, color_primary, color_secondary, shape, origin, tech_summary, kind
                FROM brands WHERE category_id = ? ORDER BY
                    CASE tier
                        WHEN 'Premium' THEN 1
                        WHEN 'Semi-Premium' THEN 2
                        WHEN 'Decent' THEN 3
                        ELSE 4
                    END, id
                """,
                (r["id"],),
            ).fetchall()
            result.append(
                {
                    "id": r["id"],
                    "name": r["name"],
                    "short": r["short_name"],
                    "sort_order": r["sort_order"],
                    "icon": r["icon"],
                    "desc": r["description"],
                    "brand_count": len(brands),
                    "brands": [
                        [
                            b["name"],
                            b["tier"],
                            b["color_primary"],
                            b["color_secondary"],
                            b["shape"],
                            b["origin"],
                            b["tech_summary"],
                            b["kind"],
                        ]
                        for b in brands
                    ],
                }
            )
        return result


def list_brands_for_category(
    category_id: str,
    tier: Optional[str] = None,
    search: Optional[str] = None,
    db_path: str = DB_PATH,
) -> List[Dict[str, Any]]:
    query = """
        SELECT category_id, name, tier, color_primary, color_secondary, shape, origin, tech_summary, kind
        FROM brands WHERE category_id = ?
    """
    params: List[Any] = [category_id]
    if tier and tier.lower() != "all":
        query += " AND LOWER(tier) = LOWER(?)"
        params.append(tier)
    if search:
        q = f"%{search.strip()}%"
        query += " AND (name LIKE ? OR origin LIKE ? OR tech_summary LIKE ?)"
        params.extend([q, q, q])
    query += " ORDER BY id"

    with get_conn(db_path) as conn:
        rows = conn.execute(query, params).fetchall()
        return [dict(r) for r in rows]


def calculate_quantities(
    area_sqft: float, project_type: str = "villa", scale: str = "Luxury"
) -> Dict[str, Any]:
    """Compute realistic indicative quantities across all 14 categories on the server."""
    area = max(100.0, float(area_sqft or 0))
    type_mult = {
        "villa": 1.0,
        "tower": 1.28,
        "hotel": 1.22,
        "suite": 0.92,
        "spa": 1.05,
        "studio": 0.96,
    }.get(project_type, 1.0)
    scale_mult = {
        "Signature / Ultra-Luxury": 1.15,
        "Luxury": 1.05,
        "Commercial Grade": 1.10,
        "Value Optimized": 0.95,
    }.get(scale, 1.0)

    eff = area * type_mult * scale_mult
    items = {
        "windows": f"{math.ceil(eff * 0.22):,} sq ft glazing",
        "paints": f"{math.ceil((eff * 3.1) / 135):,} L (2 coats)",
        "lighting": f"{max(8, math.ceil(eff / 95))} architectural fixtures",
        "meshes": f"{math.ceil(eff * 0.14):,} sq ft screen",
        "grills": f"{math.ceil(eff * 0.08):,} sq ft security grill",
        "tiles": f"{math.ceil(eff * 1.18):,} sq ft (floor + wall)",
        "railings": f"{max(12, math.ceil(eff * 0.032))} Rft balustrade",
        "doors": f"{max(2, math.ceil(eff / 420))} door sets",
        "acoustic": f"{max(1, math.ceil(eff / 1100))} acoustic doors / {math.ceil(eff * 0.06)} sq ft",
        "facades": f"{math.ceil(eff * 0.36):,} sq ft cladding",
        "sanitary": f"{max(1, math.ceil(eff / 650))} full bath sets",
        "pipes": f"{math.ceil(eff * 0.32):,} m supply & drainage",
        "cables": f"{math.ceil(eff * 0.45):,} m FRLS / LSZH wire",
        "plaster": f"{math.ceil((eff * 2.8) / 28):,} bags (25 kg eq.)",
    }
    return {
        "area_sqft": round(area, 1),
        "effective_sqft": round(eff, 1),
        "project_type": project_type,
        "scale": scale,
        "quantities": items,
    }


def format_brief(
    project_name: str,
    project_type: str,
    scale: str,
    climate: str,
    area_sqft: float,
    selections: Dict[str, Any],
    quantities: Dict[str, str],
) -> str:
    cats = list_categories()
    lines = [
        "AURAYU Architectural Specification Brief",
        f"Project: {project_name} ({project_type})",
        f"Scale: {scale} | Setting: {climate} | Area: {area_sqft:,.0f} sq ft",
        "",
    ]
    for cat in cats:
        cid = cat["id"]
        sel = selections.get(cid, {})
        b_name = sel.get("brand_name") or (sel.get("brand")[0] if isinstance(sel.get("brand"), list) else "Standard")
        b_tier = sel.get("tier") or (sel.get("brand")[1] if isinstance(sel.get("brand"), list) and len(sel.get("brand")) > 1 else "")
        series = sel.get("series", "")
        finish = sel.get("finish", {})
        f_name = finish.get("name", "") if isinstance(finish, dict) else str(finish)
        f_code = finish.get("code", "") if isinstance(finish, dict) else ""
        est = quantities.get(cid, "")
        lines.append(f"• {cat['name']}: {b_name} [{b_tier}] — {series}, {f_name} ({f_code}) | Est: {est}")
    return "\n".join(lines)


def save_inquiry(payload: Dict[str, Any], db_path: str = DB_PATH) -> Dict[str, Any]:
    ref_id = "AUR-" + uuid.uuid4().hex[:8].upper()
    project_name = str(payload.get("project_name", "Untitled Project")).strip()[:120]
    project_type = str(payload.get("project_type", "villa")).strip()
    scale = str(payload.get("scale", "Luxury")).strip()
    climate = str(payload.get("climate", "Coastal / High-Wind")).strip()
    area_sqft = max(100.0, float(payload.get("area_sqft", 4200)))
    selections = payload.get("selections", {})
    analysis = calculate_quantities(area_sqft, project_type, scale)
    brief = format_brief(
        project_name, project_type, scale, climate, area_sqft, selections, analysis["quantities"]
    )
    created_at = datetime.now(timezone.utc).isoformat()

    with get_conn(db_path) as conn:
        conn.execute(
            """
            INSERT INTO inquiries
            (ref_id, project_name, project_type, scale, climate, area_sqft, selections_json, quantities_json, brief_text, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                ref_id,
                project_name,
                project_type,
                scale,
                climate,
                area_sqft,
                json.dumps(selections),
                json.dumps(analysis["quantities"]),
                brief,
                created_at,
            ),
        )
        conn.commit()

    return {
        "ref_id": ref_id,
        "created_at": created_at,
        "analysis": analysis,
        "brief_text": brief,
        "dispatch": {
            "call_url": f"/go/call",
            "whatsapp_url": f"/go/whatsapp?ref={ref_id}",
            "sms_url": f"/go/sms?ref={ref_id}",
            "phone": PHONE_RAW,
            "phone_display": PHONE_DISPLAY,
        },
    }


def get_inquiry(ref_id: str, db_path: str = DB_PATH) -> Optional[Dict[str, Any]]:
    with get_conn(db_path) as conn:
        row = conn.execute("SELECT * FROM inquiries WHERE ref_id = ?", (ref_id,)).fetchone()
        if not row:
            return None
        return {
            "ref_id": row["ref_id"],
            "project_name": row["project_name"],
            "project_type": row["project_type"],
            "scale": row["scale"],
            "climate": row["climate"],
            "area_sqft": row["area_sqft"],
            "selections": json.loads(row["selections_json"]),
            "quantities": json.loads(row["quantities_json"]),
            "brief_text": row["brief_text"],
            "created_at": row["created_at"],
        }


def list_inquiries(limit: int = 20, db_path: str = DB_PATH) -> List[Dict[str, Any]]:
    with get_conn(db_path) as conn:
        rows = conn.execute(
            "SELECT ref_id, project_name, project_type, scale, area_sqft, created_at FROM inquiries ORDER BY created_at DESC LIMIT ?",
            (limit,),
        ).fetchall()
        return [dict(r) for r in rows]


if __name__ == "__main__":
    counts = init_db()
    print(f"AURAYU database ready at {DB_PATH} -> {counts}")
