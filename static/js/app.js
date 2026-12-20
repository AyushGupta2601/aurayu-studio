
const RENDERS = {
  villa: "/static/renders/villa.jpg",
  tower: "/static/renders/tower.jpg",
  hotel: "/static/renders/hotel.jpg",
  suite: "/static/renders/suite.jpg",
  spa: "/static/renders/spa.jpg",
  studio: "/static/renders/studio.jpg"
};
const CATEGORIES = [{"id": "windows", "name": "Aluminium & uPVC Windows", "short": "Windows", "zone": "windows", "icon": "window", "desc": "Engineered uPVC & architectural aluminium fenestration systems", "top2": ["Schüco", "Fenesta"], "brands": [["Schüco", "Premium", "#006937", "#00994D", "bar", "Germany", "Thermal-break aluminium profiles with ultra-slim 30mm sightlines, RC2/RC3 security & Uw down to 1.0 W/m²K.", "alu"], ["Reynaers", "Premium", "#003366", "#E30613", "ring", "Belgium", "MasterPatio & HiFinity minimalist sliding aluminium systems rated up to 600kg vent & C5 2000 Pa wind load.", "alu"], ["TOSTEM", "Premium", "#C8102E", "#1E293B", "box", "Japan", "Pre-engineered LIXIL aluminium systems with TEXGUARD anodized finish, factory assembly & acoustic sealing.", "alu"], ["Eternia", "Premium", "#0F4C81", "#D4AF37", "hex", "Global", "Hindalco patented Duranium™ alloy (40% stronger than standard T6-6063) with WiWA cyclone & water certification.", "alu"], ["Fenesta", "Semi-Premium", "#D71920", "#1D4ED8", "wing", "Global", "Integrated uPVC & System Aluminium portfolio with 70mm multi-chamber frames, monsoon tracks & fusion welds.", "both"], ["Deceuninck", "Semi-Premium", "#0055A4", "#00A3E0", "wave", "Belgium", "Zendow 70mm 5-chamber lead-free uPVC profiles with thermal reinforcement & 44 dB acoustic insulation.", "upvc"], ["aluplast", "Semi-Premium", "#004687", "#E60012", "tri", "Germany", "IDEAL 4000/8000 multi-chamber uPVC systems with optional Aluskin® aluminium exterior shells & Woodec foils.", "both"], ["Weatherseal", "Semi-Premium", "#4B2E83", "#E91E63", "arc", "Asian Paints", "Struva Plus aluminium & uPVC fenestration engineered for 2.5 kPa wind load & seamless multi-point locking.", "both"], ["AIS Windows", "Decent", "#0072BC", "#F59E0B", "diamond", "India", "End-to-end Asahi glass-integrated uPVC & aluminium systems with DGU solar-control & acoustic glazing.", "both"], ["Alteza", "Decent", "#1F2937", "#0EA5E9", "slash", "India", "Architectural aluminium sliding, casement & bi-fold series tailored for contemporary villas & commercial bays.", "alu"], ["Encraft", "Decent", "#065F46", "#10B981", "grid", "India", "Precision extruded uPVC & system aluminium profiles featuring hurricane bars & UV-stabilized compounds.", "both"], ["Renomate", "Decent", "#334155", "#C5A059", "bar", "India", "Slim-line Nalco T6-6063 architectural aluminium & Retro Slim sliders with 2.7mm gauge thermal profiles.", "alu"], ["Aparna Venster", "Value", "#B91C1C", "#1F2937", "box", "India", "Lead-free tropicalized uPVC casement & 3-track slider profiles built for high-UV heat stability.", "upvc"], ["Simta Astrix", "Value", "#0E7490", "#0284C7", "ring", "India", "Cost-effective multi-chamber uPVC profiles with steel reinforcement & laminated woodgrain options.", "upvc"], ["Prominance", "Value", "#1D4ED8", "#3B82F6", "wave", "India", "Value-engineered high-UV resistant uPVC window systems tested for thermal retention & monsoon drainage.", "upvc"], ["Sudhakar", "Value", "#15803D", "#16A34A", "hex", "India", "Practical ISI-compliant uPVC sliding and casement series suited for mass residential developments.", "upvc"]]}, {"id": "paints", "name": "Paints & Coatings", "short": "Wall & Texture", "zone": "walls", "icon": "paint", "desc": "Luxury emulsions, primers, metallic textures & weatherproof exterior coatings", "top2": ["Asian Paints", "Dulux"], "brands": [["Asian Paints", "Premium", "#E31837", "#FDB913", "wing", "India", "Royale Glitz Ultra Sheen / Ultra Matt, Royale Base Coat Primer & Nilaya Arc architectural textures.", "paint"], ["Dulux", "Premium", "#0033A0", "#00AEEF", "wave", "AkzoNobel", "Velvet Touch Diamond Glo & Pearl Glo emulsions with stain-resistant & zero added lead/mercury.", "paint"], ["Jotun", "Premium", "#003B71", "#E31837", "ring", "Norway", "Fenomastic Wonderwall Lux ultra-low VOC (4 g/L), Class 1 wet-scrub & GREENGUARD Gold finish.", "paint"], ["Sherwin-Williams", "Premium", "#005596", "#E31837", "arc", "USA", "Emerald® Zero-VOC interior acrylic-latex with 40% volume solids & antimicrobial mildew shield.", "paint"], ["Berger Paints", "Semi-Premium", "#0072BC", "#EC008C", "diamond", "India", "Silk Glamor High Sheen, Soft Sheen, Silk Matt & Silk Metallics with 150–170 sq ft/L coverage.", "paint"], ["Kansai Nerolac", "Semi-Premium", "#004B87", "#E60012", "hex", "Japan", "Impressions Ultra Fresh & Beauty Gold low-VOC coatings with active air-purifying technology.", "paint"], ["Birla Opus", "Semi-Premium", "#7C2D12", "#D97706", "tri", "India", "One True Look & Calista high-opacity architectural interior/exterior emulsions & wood coatings.", "paint"], ["Nippon Paint", "Semi-Premium", "#E60012", "#004098", "bar", "Japan", "Spot-Less Plus & Momento designer textured finishes engineered with anti-fungal silver ions.", "paint"], ["Benjamin Moore", "Decent", "#C8102E", "#1E293B", "box", "USA", "Regal® Select & Aura® Gennex colorant technology delivering rich true-hue hide in 2 coats.", "paint"], ["Indigo Paints", "Decent", "#4338CA", "#EAB308", "slash", "India", "Metallic Emulsions, Ceiling Coat & Floor Coat specialty finishes with strong stain washability.", "paint"], ["JSW Paints", "Decent", "#0F4C81", "#10B981", "wave", "India", "Pixa & Halo Any Colour One Price water-based low-VOC architectural emulsions.", "paint"], ["Shalimar Paints", "Decent", "#991B1B", "#F59E0B", "ring", "India", "Signature Luxury Emulsion & Weather Pro exterior acrylics with long UV durability.", "paint"], ["British Paints", "Value", "#1D4ED8", "#DC2626", "bar", "India", "Glamour & Master interior emulsions suited for economical repainting & housing estates.", "paint"], ["Snowcem Paints", "Value", "#047857", "#64748B", "grid", "India", "Iconic waterproof cement paints & textured exterior masonry coatings for tropical climates.", "paint"], ["Sheenlac", "Value", "#B45309", "#1E293B", "box", "India", "Wood finishes, PU sealers & practical interior emulsions delivering smooth satin build.", "paint"], ["Gem Paints", "Value", "#334155", "#0EA5E9", "tri", "India", "Value acrylic distemper, exterior primers & budget emulsion systems for volume projects.", "paint"]]}, {"id": "lighting", "name": "Lights", "short": "Lights", "zone": "lighting", "icon": "light", "desc": "Precision linear, track, recessed downlights & smart dimming controls", "top2": ["iGuzzini", "Philips CoreLine"], "brands": [["iGuzzini", "Premium", "#111827", "#EAB308", "slash", "Italy", "Laser Blade® recessed optical cells delivering 120–129 lm/W, CRI 95–97 & 50,000 hr L90 B10 rating.", "light"], ["Flos Architectural", "Premium", "#0F172A", "#94A3B8", "bar", "Italy", "Zero Track® ultra-minimalist magnetic rail & Atom precision spotlights (CRI 90, 2700K/3000K).", "light"], ["Lutron", "Premium", "#005587", "#00AEEF", "wave", "USA", "HomeWorks® Digital 0.1% flicker-free dimming & Class A silent smart lighting ecosystems.", "light"], ["Artemide", "Premium", "#DC2626", "#111827", "ring", "Italy", "Architectural suspension & linear optical systems engineered for human-centric lighting.", "light"], ["Philips CoreLine", "Semi-Premium", "#0066CC", "#00A8E8", "arc", "Signify", "140–160 lm/W DALI-2 connected luminaires, IP54/IP65 wet-rated panels & Interact smart controls.", "light"], ["Zumtobel", "Semi-Premium", "#003B71", "#10B981", "hex", "Austria", "Museum-grade track & circadian linear lighting with low UGR<16 visual comfort.", "light"], ["Vibia", "Semi-Premium", "#334155", "#C5A059", "diamond", "Spain", "Architectural indirect cove, pendant & sculptural ceiling systems for hospitality lounges.", "light"], ["ERCO", "Semi-Premium", "#1E293B", "#F59E0B", "box", "Germany", "Darklight precision optics & architectural facade wall-washers for galleries & landmark towers.", "light"], ["Jaquar Lighting", "Decent", "#0F4C81", "#D4AF37", "wing", "India", "Decorative chandeliers, recessed architectural COB downlights & outdoor bollard systems.", "light"], ["Havells", "Decent", "#E31837", "#111827", "bar", "India", "Commercial LED panels, smart Wi-Fi tunable downlights & surge-protected outdoor floods.", "light"], ["Wipro Lighting", "Decent", "#0284C7", "#6366F1", "ring", "India", "High-efficacy office troffers, PoE smart lighting & architectural linear profiles.", "light"], ["Rlite India", "Decent", "#B45309", "#1E293B", "tri", "India", "Facade grazing, underwater pool LEDs & IP67 landscape pathway lighting systems.", "light"], ["Crompton", "Value", "#0072BC", "#38BDF8", "box", "India", "Reliable residential LED slim panels, batten lights & smart app-enabled bulbs.", "light"], ["Bajaj Electricals", "Value", "#003057", "#E31837", "wave", "India", "Durable commercial streetlights, downlights & value LED fixtures with wide service reach.", "light"], ["Syska LED", "Value", "#0F766E", "#14B8A6", "slash", "India", "Affordable RGB/tunable strip lighting, smart panels & surface downlights for homes.", "light"], ["Surya Roshni", "Value", "#EA580C", "#FACC15", "arc", "India", "High-volume ISI LED battens, recessed panels & industrial high-bay luminaires.", "light"]]}, {"id": "meshes", "name": "Meshes & Screens", "short": "Insect & Solar", "zone": "windows", "icon": "grid", "desc": "Pleated, roller, magnetic & security insect-screening systems", "top2": ["Phifer", "Saint-Gobain ADFORS"], "brands": [["Phifer", "Premium", "#003B71", "#00AEEF", "wave", "USA", "BetterVue® & UltraVue® WaterShed hydrophobic fiberglass & SS316 security screens with 40% clearer outward visibility.", "mesh"], ["Saint-Gobain ADFORS", "Premium", "#00539B", "#E4002B", "arc", "France", "Extra Strength & Clear Advantage coated fiberglass screens with GREENGUARD Gold air-quality certification.", "mesh"], ["Bettio", "Premium", "#1E293B", "#C5A059", "bar", "Italy", "Neoscenica® patented wind-resistant lateral pleated screens with zero bottom threshold rail.", "mesh"], ["Centor", "Premium", "#0F172A", "#64748B", "slash", "Australia", "Integrated architectural retractable screens engineered for ultra-wide bi-fold & lift-slide apertures.", "mesh"], ["Pella Screen", "Semi-Premium", "#B45309", "#1E293B", "box", "USA", "InView™ precision-woven high-transparency fiberglass screens allowing 14% more natural daylight.", "mesh"], ["Andersen TruScene", "Semi-Premium", "#991B1B", "#374151", "diamond", "USA", "Micro-fine stainless mesh with 50% greater clarity than conventional insect screening.", "mesh"], ["Freedom Screens", "Semi-Premium", "#0369A1", "#38BDF8", "wing", "Australia", "Smart-brake retractable pleated screening rated for coastal salt-spray balconies & large patios.", "mesh"], ["Genius Screens", "Semi-Premium", "#047857", "#10B981", "ring", "Italy", "Zig-zag pleated & motorized roller screens with powder-coated extruded aluminium cassettes.", "mesh"], ["ScreenGuard", "Decent", "#1F2937", "#EF4444", "hex", "Australia", "Marine-grade 316 stainless steel security mesh tested against knife-shear & dynamic impact.", "mesh"], ["PleatLine", "Decent", "#334155", "#0EA5E9", "grid", "India", "Slim-frame 18mm & 25mm pleated door screens with UV-coated polypropylene accordion mesh.", "mesh"], ["MeshTech", "Decent", "#1D4ED8", "#60A5FA", "tri", "India", "SS304 black matte & charcoal fiberglass mesh systems compatible with 3-track sliding windows.", "mesh"], ["SleekGuard", "Decent", "#475569", "#F59E0B", "bar", "India", "Magnetic & Velcro-free framed window screens with anodized aluminium corner cleats.", "mesh"], ["ClearView Net", "Value", "#0F766E", "#2DD4BF", "wave", "India", "Budget-friendly fiberglass & PVC-coated mesh rolls for standard residential sliding windows.", "mesh"], ["SafeNet Pro", "Value", "#4338CA", "#818CF8", "box", "India", "Economical aluminium-framed hinged insect screens with spring-loaded magnetic catch.", "mesh"], ["MosqShield", "Value", "#15803D", "#4ADE80", "ring", "India", "DIY & contractor-grade washable pleated mesh kits for doors, ventilators & kitchens.", "mesh"], ["EcoMesh", "Value", "#52525B", "#A1A1AA", "grid", "India", "Value stainless 202/304 & HDPE insect mesh rolls engineered for standard builder-grade tracks.", "mesh"]]}, {"id": "grills", "name": "Grills", "short": "Safety Grills", "zone": "grills", "icon": "grid", "desc": "Invisible SS316 grills, laser-cut screens & security window guards", "top2": ["SteelLine", "Jindal Stainless"], "brands": [["SteelLine", "Premium", "#1E293B", "#38BDF8", "bar", "India", "Marine-grade SS316 nylon-coated high-tensile invisible balcony safety grills (2.0–2.5 mm).", "grill"], ["SafeGrill Pro", "Premium", "#0F172A", "#D4AF37", "grid", "Singapore", "Architectural anodized track invisible grills engineered for 400+ kg tensile load per wire.", "grill"], ["Jindal Stainless", "Premium", "#E11D48", "#1E293B", "ring", "India", "SS304 / SS316L laser-cut architectural safety screens & corrosion-free perimeter grills.", "grill"], ["McNICHOLS", "Premium", "#374151", "#10B981", "hex", "USA", "Perforated metal, woven wire mesh & architectural louver safety grill panels.", "grill"], ["Ozone Grills", "Semi-Premium", "#DC2626", "#111827", "slash", "India", "Modular stainless security screens, child-safety window guards & powder-coated frames.", "grill"], ["Kich Security", "Semi-Premium", "#7C2D12", "#D97706", "box", "India", "316 marine-grade modular stainless window & balcony security grill kits.", "grill"], ["ScreenGuard", "Semi-Premium", "#1F2937", "#EF4444", "diamond", "Australia", "Impact-tested SS316 security mesh grills resisting knife shear & coastal salt spray.", "grill"], ["Hafele Security", "Semi-Premium", "#B91C1C", "#334155", "wing", "Germany", "Sleek architectural aluminium louvers & concealed-fastener balcony safety screens.", "grill"], ["Alstone Grills", "Decent", "#0F4C81", "#10B981", "tri", "India", "CNC-routed exterior aluminium facade screens & decorative safety ventilation grills.", "grill"], ["DormaKaba Guard", "Decent", "#004687", "#F59E0B", "arc", "Switzerland", "Engineered safety brackets & tensioned cable assemblies for mid-rise balconies.", "grill"], ["AeroGrill", "Decent", "#0E7490", "#64748B", "wave", "India", "Powder-coated galvanized steel window grills tailored for contemporary apartments.", "grill"], ["LaserCraft", "Decent", "#4338CA", "#818CF8", "grid", "India", "Custom geometric MS/SS laser-cut elevation grills with zinc-rich anti-rust primer.", "grill"], ["SafeGrill", "Value", "#0F766E", "#2DD4BF", "bar", "India", "Budget-friendly SS316 invisible wire grill systems with anodized wall channels.", "grill"], ["MetGrill", "Value", "#1D4ED8", "#475569", "box", "India", "Prefabricated MS tubular window & staircase safety grills for volume housing.", "grill"], ["GuardPro", "Value", "#15803D", "#3F6212", "ring", "India", "Economical aluminium & SS202 utility balcony grills for residential towers.", "grill"], ["IronShield", "Value", "#52525B", "#A1A1AA", "slash", "India", "Standard builder-grade mild-steel grills with epoxy primer & matte powder coat.", "grill"]]}, {"id": "tiles", "name": "Tiles & Marbles", "short": "Tiles", "zone": "floor", "icon": "tile", "desc": "Sintered stone slabs, large-format porcelain, marble & anti-slip pavers", "top2": ["Cosentino Dekton", "Porcelanosa"], "brands": [["Cosentino Dekton", "Premium", "#1E293B", "#C5A059", "bar", "Spain", "Ultra-compact sintered stone slabs (3300×1630 mm, 4–30 mm) for floors, stairs & facades.", "tile"], ["Porcelanosa", "Premium", "#881337", "#1E293B", "box", "Spain", "Bottega Caliza & high-relief rectified ceramic/porcelain collections with V3 tonal realism.", "tile"], ["Florim Magnum", "Premium", "#0F172A", "#94A3B8", "diamond", "Italy", "6mm thin architectural porcelain stoneware slabs up to 160×320 cm for seamless luxury walls.", "tile"], ["Iris Ceramica", "Premium", "#004687", "#D4AF37", "hex", "Italy", "Active Surfaces® photocatalytic antibacterial porcelain slabs for wellness & hospitality spaces.", "tile"], ["Kajaria Eternity", "Semi-Premium", "#B91C1C", "#111827", "ring", "India", "1200×2400 mm glazed vitrified slabs, 0.08% water absorption & 35 N/mm² flexural strength.", "tile"], ["Simpolo Vitrified", "Semi-Premium", "#1D4ED8", "#38BDF8", "wing", "India", "iM+ antimicrobial porcelain slabs, book-matched Statuario veining & R11 outdoor pavers.", "tile"], ["RAK Ceramics", "Semi-Premium", "#0F4C81", "#E31837", "tri", "UAE", "Full-body architectural porcelain slabs built to demanding international commercial specs.", "tile"], ["Nitco", "Semi-Premium", "#7C2D12", "#D97706", "arc", "India", "Imported Italian marble pairing with high-gloss designer vitrified floor & wall collections.", "tile"], ["Somany Ceramics", "Decent", "#005596", "#F59E0B", "wave", "India", "Duragres glazed vitrified tiles & Slip Shield anti-skid flooring with matched wall sets.", "tile"], ["Qutone", "Decent", "#334155", "#C5A059", "slash", "India", "Statement oversized porcelain slabs in Onyx, Travertine & dramatic high-polish finishes.", "tile"], ["Asian Granito", "Decent", "#047857", "#10B981", "grid", "India", "Engineered quartz surfaces paired with large-format vitrified floor & facade tiles.", "tile"], ["Johnson Tiles", "Decent", "#991B1B", "#374151", "bar", "India", "Heavy-duty commercial vitrified pavers, germ-free bath tiles & industrial acid-resistant series.", "tile"], ["Varmora Granito", "Value", "#0E7490", "#0284C7", "box", "India", "Cost-effective GVT & PGVT porcelain series with dependable calibration & export consistency.", "tile"], ["Orientbell", "Value", "#4338CA", "#818CF8", "ring", "India", "Digital ceramic wall tiles, wood-plank floors & cool-roof reflective terrace tiles.", "tile"], ["Rollence Granito", "Value", "#0F766E", "#2DD4BF", "diamond", "India", "Export-grade 800×1600 & 1200×1800 mm Statuario, Onyx & Beige porcelain slabs.", "tile"], ["Lycos Ceramic", "Value", "#52525B", "#A1A1AA", "hex", "India", "Value vitrified floor & glossy wall tiles tailored for large-volume residential builds.", "tile"]]}, {"id": "railings", "name": "Railings", "short": "Balustrades", "zone": "railings", "icon": "layers", "desc": "Frameless glass balustrades, PVD cap rails & stainless handrails", "top2": ["Q-railing", "Sadev"], "brands": [["Q-railing", "Premium", "#003057", "#E31837", "slash", "Germany", "Easy Glass® Prime/Strong frameless aluminium base-shoe balustrades tested up to 3.0 kN/m.", "railing"], ["Sadev", "Premium", "#0F172A", "#D4AF37", "diamond", "France", "Point-fixed spider glazing & stainless tension balustrade hardware for cantilevers.", "railing"], ["C.R. Laurence", "Premium", "#1E3A8A", "#93C5FD", "bar", "USA", "G-Series frameless glass railings, wet-glaze shoe systems & architectural PVD cap rails.", "railing"], ["Jindal Stainless", "Premium", "#E11D48", "#1E293B", "ring", "India", "Architectural SS304 & coastal-grade SS316L brushed/mirror handrail & post systems.", "railing"], ["GlassCraft", "Semi-Premium", "#0284C7", "#0F172A", "tri", "Global", "Laminated SentryGlas® structural glass railings with anodized champagne & bronze rails.", "railing"], ["Ozone Architectural", "Semi-Premium", "#DC2626", "#111827", "hex", "India", "SS304/316 modular glass spigots, patch fittings & slim handrail balustrade kits.", "railing"], ["DormaKaba", "Semi-Premium", "#004687", "#F59E0B", "wing", "Switzerland", "Engineered glass balustrade clamps, acoustic dividers & heavy-duty stair hardware.", "railing"], ["Enox", "Semi-Premium", "#0F766E", "#1E293B", "arc", "Global", "Coastal-rated duplex steel glass clamps & frameless staircase balustrade kits.", "railing"], ["Hafele", "Decent", "#B91C1C", "#334155", "box", "Germany", "LED-integrated handrail profiles, modular stair railings & glass balustrade connectors.", "railing"], ["Kich", "Decent", "#7C2D12", "#D97706", "ring", "India", "316 marine-grade modular stainless railing balustrades with zero-weld assembly.", "railing"], ["Vetrotech", "Decent", "#0369A1", "#38BDF8", "grid", "Saint-Gobain", "Architectural laminated balustrade glass engineered for structural impact safety.", "railing"], ["AluRail", "Decent", "#334155", "#C5A059", "bar", "India", "Powder-coated extruded aluminium & glass balcony railings for modern residences.", "railing"], ["Apex Rail", "Value", "#334155", "#94A3B8", "slash", "India", "Cost-effective SS304 round/square pipe railings & welded stair handrails.", "railing"], ["MetRail", "Value", "#1D4ED8", "#475569", "box", "India", "Prefabricated MS tubular staircase & terrace railings with anti-rust coating.", "railing"], ["ClearEdge Rail", "Value", "#0E7490", "#64748B", "wave", "India", "Value spigot-mounted toughened glass balcony railings for residential apartments.", "railing"], ["RailPro", "Value", "#52525B", "#A1A1AA", "grid", "India", "Economical aluminium top-rail & stainless balustrade kits for budget builds.", "railing"]]}, {"id": "doors", "name": "Engineered Wooden Doors", "short": "Wood Doors", "zone": "door", "icon": "door", "desc": "Factory-finished veneer, WPC, flush, pivot & armoured security doors", "top2": ["Hörmann", "Mikasa Doors"], "brands": [["Hörmann", "Premium", "#003B71", "#FACC15", "box", "Germany", "ThermoSafe™ aluminium security entrance doors (RC3) & ZKH engineered steel/timber systems.", "door"], ["Mikasa Doors", "Premium", "#7C2D12", "#D97706", "slash", "Greenlam", "Factory-finished engineered real-veneer doorsets with matching frames & concealed hinges.", "door"], ["Barausse", "Premium", "#1E293B", "#C5A059", "bar", "Italy", "Flush-to-wall architectural pivot & pocket doors in smoked oak, lacquer & textured veneer.", "door"], ["Dierre", "Premium", "#991B1B", "#111827", "ring", "Italy", "Armoured Italian entrance doors combining multi-bolt steel cores with refined walnut skins.", "door"], ["CenturyDoors", "Semi-Premium", "#B91C1C", "#1E293B", "wing", "India", "ViroKill® boiling-water-proof flush, laminated & solid-core decorative residential doors.", "door"], ["Greenply Doors", "Semi-Premium", "#15803D", "#4ADE80", "arc", "India", "Moisture-resistant E0 low-emission engineered wood doors ideal for humid & coastal interiors.", "door"], ["Tata Pravesh", "Semi-Premium", "#004687", "#38BDF8", "diamond", "India", "Wood-finished galvanized steel security doors with zero warping, termites or shrinkage.", "door"], ["Godrej Interio", "Semi-Premium", "#C8102E", "#475569", "hex", "India", "High-security steel & designer laminated doorsets engineered with multi-point locking.", "door"], ["Wesmarc", "Decent", "#334155", "#F59E0B", "tri", "India", "European-style factory-finished CPL laminate & engineered wood doors with acoustic seals.", "door"], ["Merino Doors", "Decent", "#0F4C81", "#0EA5E9", "wave", "India", "Termite-proof WPC & HPL clad interior doors engineered for bathrooms & coastal projects.", "door"], ["Durian Doors", "Decent", "#9A3412", "#FB923C", "grid", "India", "Contemporary factory-veneered & PU-coated flush doors across warm walnut & ash tones.", "door"], ["Jacsons Veneer", "Decent", "#065F46", "#34D399", "bar", "India", "Century-old craftsmanship in natural teak, walnut & crown-cut architectural door veneers.", "door"], ["Tufwud", "Value", "#1D4ED8", "#93C5FD", "box", "India", "Practical engineered solid-core & FRP/WPC doors for apartments & institutional wings.", "door"], ["Abista Doors", "Value", "#4338CA", "#A5B4FC", "ring", "India", "Factory-finished value flush, veneer & WPC doors ready for rapid dry-site installation.", "door"], ["Duro Doors", "Value", "#78350F", "#F59E0B", "slash", "India", "Durable laminated & molded skin interior doors built for balanced commercial budgets.", "door"], ["Shraddha Doors", "Value", "#52525B", "#A1A1AA", "grid", "India", "Economical builder-grade flush & pinewood core doors with primer or basic laminate.", "door"]]}, {"id": "acoustic", "name": "Acoustic Doors", "short": "Acoustic", "zone": "ceiling", "icon": "volume", "desc": "Sound-rated acoustic doors (32–48 dB), mineral ceilings & wall baffles", "top2": ["ASSA ABLOY", "Ecophon"], "brands": [["ASSA ABLOY", "Premium", "#0072BC", "#0F172A", "bar", "Sweden", "Acoustic wooden & steel doorsets rated 36–44 dB with automatic drop-down perimeter seals.", "acoustic"], ["Ecophon", "Premium", "#005596", "#10B981", "wave", "Saint-Gobain", "Focus™ & Solo™ glass-wool ceilings achieving Class A sound absorption (NRC 0.85–0.95).", "acoustic"], ["Armstrong Ceilings", "Premium", "#1E293B", "#0EA5E9", "grid", "USA", "Ultima+ & MetalWorks acoustic panels engineered for crisp speech intelligibility in boardrooms.", "acoustic"], ["Rockfon", "Premium", "#004687", "#EF4444", "hex", "Denmark", "Stone-wool acoustic tiles delivering Class A1 non-combustible fire safety & 100% humidity stability.", "acoustic"], ["Knauf AMF", "Semi-Premium", "#0066CC", "#38BDF8", "box", "Germany", "Thermatex® mineral fiber tiles & acoustic baffles balancing NRC absorption & CAC attenuation.", "acoustic"], ["IAC Acoustics", "Semi-Premium", "#0F172A", "#D4AF37", "slash", "UK", "Noise-Lock® studio & auditorium steel acoustic doorsets rated up to STC 50+.", "acoustic"], ["Gyproc Rigitone", "Semi-Premium", "#00539B", "#F59E0B", "diamond", "Saint-Gobain", "Seamless perforated acoustic plasterboards with Activ'Air® indoor VOC purification.", "acoustic"], ["Hunter Douglas", "Semi-Premium", "#1F2937", "#C5A059", "tri", "Netherlands", "Linear wood & felt architectural acoustic ceilings with integrated slot-diffuser lines.", "acoustic"], ["Anutone", "Decent", "#B91C1C", "#1E293B", "ring", "India", "Strand & Slit acoustic wall panels, fabric-wrapped absorbers & cinema ceiling systems.", "acoustic"], ["Owa Ceilings", "Decent", "#0369A1", "#94A3B8", "arc", "Germany", "OwaPlan seamless acoustic plaster & modular mineral board systems for offices.", "acoustic"], ["Kinetics Noise", "Decent", "#0F766E", "#2DD4BF", "bar", "USA", "Sound-control wall curtains, studio diffusers & floating floor acoustic isolation pads.", "acoustic"], ["Autex Acoustics", "Decent", "#4338CA", "#A5B4FC", "wing", "NZ", "Carbon-neutral PET felt acoustic baffles, sculpted ceiling fins & pin-board wall tiles.", "acoustic"], ["SonaSpray", "Value", "#047857", "#6EE7B7", "wave", "India", "Seamless spray-applied acoustic cellulose plaster for soffits, gyms & large lobbies.", "acoustic"], ["AcoustiFlex", "Value", "#334155", "#64748B", "grid", "India", "Budget polyester fiber wall panels & acoustic foam tiles for conference pods.", "acoustic"], ["SoundBlock", "Value", "#9A3412", "#FDBA74", "box", "India", "Value mass-loaded vinyl (MLV) barriers & mineral wool partition infill rolls.", "acoustic"], ["QuietBoard", "Value", "#52525B", "#A1A1AA", "slash", "India", "Economical perforated gypsum & wood-wool ceiling tiles for classrooms & corridors.", "acoustic"]]}, {"id": "facades", "name": "Facades & Cladding", "short": "HPL & ACP", "zone": "facade", "icon": "building", "desc": "High-pressure laminates, fire-rated A2 ACP panels & ventilated rainscreens", "top2": ["Trespa Meteon", "ALUCOBOND"], "brands": [["Trespa Meteon", "Premium", "#004687", "#F59E0B", "box", "Netherlands", "EBC-cured HPL rainscreen panels (6–13 mm) in Uni, Lumen, Metallic & Wood decors with 10+ yr UV lock.", "facade"], ["ALUCOBOND", "Premium", "#003057", "#00AEEF", "bar", "3A Composites", "EN 13501-1 Class A2-s1, d0 non-combustible mineral-core aluminium composite (EN AW 5005 alloy).", "facade"], ["ALPOLIC", "Premium", "#C8102E", "#1E293B", "diamond", "Japan", "Mitsubishi Chemical FR & A2 composite cladding featuring Lumiflon™ FEVE fluoropolymer coatings.", "facade"], ["Fundermax", "Premium", "#15803D", "#0F172A", "hex", "Austria", "Max Exterior® NT-finish architectural HPL panels engineered for extreme rainscreen climates.", "facade"], ["NBK Terracotta", "Semi-Premium", "#9A3412", "#D97706", "grid", "Hunter Douglas", "Extruded architectural terracotta baguettes & ventilated ceramic facade rainscreen tiles.", "facade"], ["Aludecor", "Semi-Premium", "#E31837", "#0F172A", "slash", "India", "Fire-retardant FR/A2 aluminium composite panels with PVDF & textured zinc/stone series.", "facade"], ["VIVA ACP", "Semi-Premium", "#004B87", "#EAB308", "wing", "India", "Asia's high-capacity ACP manufacturer offering FR Class A2, woodgrain, stone & metallic coats.", "facade"], ["Eurobond", "Semi-Premium", "#0F4C81", "#38BDF8", "ring", "India", "300+ PVDF-coated ACP, zinc composite & HPL architectural elevation cladding finishes.", "facade"], ["Alstone", "Decent", "#1F2937", "#10B981", "tri", "India", "Aluminium honeycomb panels, louvers, HPL & fire-retardant facade cladding solutions.", "facade"], ["Everest Rapicon", "Decent", "#00665E", "#F59E0B", "wave", "India", "Fiber-cement exterior cladding planks & ventilated facade boards with zero termite risk.", "facade"], ["E3 ACP", "Decent", "#4338CA", "#818CF8", "arc", "India", "Exterior elevation ACP, HPL & matte soffit panel systems with vibrant wood & stone tones.", "facade"], ["Virgo ACP", "Decent", "#B91C1C", "#475569", "bar", "India", "Architectural aluminium composite panels in PVDF solid, brushed, mirror & wooden textures.", "facade"], ["Wonder Alu", "Value", "#0E7490", "#64748B", "box", "India", "Value-oriented interior/exterior ACP sheets for signage, canopies & commercial fronts.", "facade"], ["Alex Panels", "Value", "#334155", "#94A3B8", "grid", "India", "Economical PVDF & PE coated composite panels suitable for standard building elevations.", "facade"], ["Timexbond", "Value", "#0F766E", "#2DD4BF", "slash", "India", "Budget-friendly wood & matte ACP sheets for rapid residential elevation retrofits.", "facade"], ["CityBond", "Value", "#52525B", "#A1A1AA", "ring", "India", "Standard architectural ACP cladding panels engineered for cost-conscious projects.", "facade"]]}, {"id": "sanitary", "name": "Sanitaryware & Bath", "short": "PVD & Smart WC", "zone": "sanitary", "icon": "droplet", "desc": "Smart toilets, ceramic suites, thermostatic showers & PVD faucet finishes", "top2": ["KOHLER", "GROHE"], "brands": [["KOHLER", "Premium", "#111827", "#C5A059", "bar", "USA", "Numi 2.0 & Veil intelligent toilets, sculptural freestanding tubs & vibrant PVD faucet finishes.", "sanitary"], ["GROHE", "Premium", "#004687", "#00AEEF", "wave", "Germany", "PVD Cool Sunrise, Warm Sunset, Hard Graphite & Phantom Black fittings with 5 L/min EcoJoy flow.", "sanitary"], ["TOTO", "Premium", "#003366", "#38BDF8", "box", "Japan", "Neorest NX1 smart WC with Tornado Flush (3.8/3.0 LPF), Cefiontect glaze & EWATER+ sanitization.", "sanitary"], ["Geberit", "Premium", "#0055A4", "#00A3E0", "ring", "Switzerland", "AquaClean Mera Comfort shower toilet, concealed Sigma cisterns & KeraTect rimless ceramic.", "sanitary"], ["Hansgrohe", "Semi-Premium", "#00665E", "#10B981", "arc", "Germany", "Raindance Select, PowderRain showers & AXOR designer collections in brushed bronze & chrome.", "sanitary"], ["Duravit", "Semi-Premium", "#0F172A", "#64748B", "slash", "Germany", "Philippe Starck designer ceramics, SensoWash® seats & HygieneGlaze antibacterial enamel.", "sanitary"], ["Villeroy & Boch", "Semi-Premium", "#1E3A8A", "#D4AF37", "diamond", "Germany", "Quaryl® freestanding tubs, DirectFlush rimless WCs & CeramicPlus stain-repellent finishes.", "sanitary"], ["Laufen", "Semi-Premium", "#991B1B", "#1E293B", "hex", "Switzerland", "SaphirKeramik® ultra-thin rim basins & architectural Swiss bathroom furniture suites.", "sanitary"], ["Jaquar", "Decent", "#0F4C81", "#F59E0B", "wing", "India", "Complete bath systems: chrome/graphite/gold-dust faucets, whirlpools & concealed diverters.", "sanitary"], ["Roca", "Decent", "#004B87", "#E31837", "bar", "Spain", "European vitrified sanitaryware, In-Tank WCs & water-saving dual-flush concealed systems.", "sanitary"], ["Nobili", "Decent", "#B45309", "#1E293B", "tri", "Italy", "Italian brass mixers with low-lead cartridges & sleek matte PVD finishes.", "sanitary"], ["CERA", "Decent", "#E31837", "#005596", "ring", "India", "Snow-white sanitary ceramics, rain showers & modern vanity basins across balanced tiers.", "sanitary"], ["Hindware", "Value", "#0033A0", "#EF4444", "box", "India", "High-availability EWCs, washbasins & brass faucets designed for reliable everyday performance.", "sanitary"], ["Parryware", "Value", "#0284C7", "#1E293B", "wave", "India", "Affordable Roca-group ceramics, flush cisterns & sleek bathroom accessories.", "sanitary"], ["Kerovit", "Value", "#0F766E", "#14B8A6", "grid", "India", "Contemporary chrome & matte-black CP fittings paired with compact sanitary suites.", "sanitary"], ["Prayag", "Value", "#334155", "#64748B", "slash", "India", "Economical PTMT & stainless faucets, angle valves & utility sanitaryware for mass builds.", "sanitary"]]}, {"id": "plumbing", "name": "Pipes & Plumbing", "short": "PEX, CPVC & Drainage", "zone": "sanitary", "icon": "pipe", "desc": "Silent acoustic drainage, crosslinked PEX, CPVC & PPR pressure networks", "top2": ["Geberit Silent-db20", "Uponor AquaPEX"], "brands": [["Geberit Silent-db20", "Premium", "#0055A4", "#00A3E0", "ring", "Switzerland", "Mineral-reinforced acoustic drainage rated for ultra-quiet wastewater routing in luxury towers.", "pipe"], ["Uponor AquaPEX", "Premium", "#004B87", "#E31837", "wave", "Finland", "Crosslinked PEX-a flexible piping with ProPEX® expansion joints & 25-year thermal warranty.", "pipe"], ["Viega", "Premium", "#1E293B", "#FACC15", "bar", "Germany", "Copper, stainless & smart press-fit plumbing technology engineered for leak-proof precision.", "pipe"], ["Rehau Rautitan", "Premium", "#C8102E", "#0F172A", "hex", "Germany", "Hygiene-certified PE-Xa plumbing & silent Raupiano Plus acoustic soil drainage systems.", "pipe"], ["Astral Pipes", "Semi-Premium", "#0033A0", "#EF4444", "diamond", "India", "NSF-certified CPVC Pro, Silencio low-noise drainage & PPR-C hot/cold pressure networks.", "pipe"], ["Ashirvad Pipes", "Semi-Premium", "#E31837", "#005596", "arc", "Aliaxis", "FlowGuard® Plus CPVC, Silent SWR & lead-free uPVC systems built for high-rise pressure.", "pipe"], ["Supreme Industries", "Semi-Premium", "#004687", "#F59E0B", "box", "India", "Lifeline CPVC, AquaGold uPVC & SilenZ acoustic drainage engineered with virgin resin.", "pipe"], ["Finolex Pipes", "Semi-Premium", "#0072BC", "#E31837", "wing", "India", "ISI-certified rigid PVC, SWR & CPVC plumbing lines trusted across residential builds.", "pipe"], ["Prince Pipes", "Decent", "#0F4C81", "#10B981", "tri", "India", "FlowGuard Plus CPVC, Easyfit RE & SilentFit drainage with full molded fitting range.", "pipe"], ["APL Apollo Pipes", "Decent", "#B91C1C", "#334155", "bar", "India", "High-impact CPVC, HDPE & uPVC column/plumbing pipes with tight dimensional tolerance.", "pipe"], ["Vectus", "Decent", "#0E7490", "#38BDF8", "ring", "India", "Lead-free CPVC, multi-layer tanks & solvent-welded SWR drainage pipes for mid-rise projects.", "pipe"], ["Ajay Pipes", "Decent", "#9A3412", "#F59E0B", "slash", "India", "Flowline CPVC & high-density drainage piping engineered for hot-water solar integration.", "pipe"], ["Jain Irrigation", "Value", "#15803D", "#4ADE80", "wave", "India", "Large-scale uPVC, HDPE & drainage utility piping ideal for expansive site infrastructure.", "pipe"], ["Kisan Group", "Value", "#334155", "#0EA5E9", "grid", "India", "Value SWR drainage, agricultural & residential PVC plumbing fittings.", "pipe"], ["Skipper Pipes", "Value", "#4338CA", "#818CF8", "box", "India", "Economical CPVC & rigid PVC piping backed by consistent multi-plant extrusion.", "pipe"], ["Star Pipes", "Value", "#52525B", "#A1A1AA", "hex", "India", "Budget-friendly ISI-compliant PVC & drainage pipe systems for utility projects.", "pipe"]]}, {"id": "cables", "name": "Cables & Wires", "short": "FR, FRLS & ZHFR", "zone": "lighting", "icon": "zap", "desc": "99.97% pure electrolytic copper house wiring, fire-safe ZHFR & solar DC cables", "top2": ["Prysmian FP200 Gold", "Nexans H07Z1-K"], "brands": [["Prysmian FP200 Gold", "Premium", "#003366", "#EAB308", "bar", "Italy", "BS 7629 fire-resistant emergency circuit cables with Insudite® damage-resistant insulation.", "cable"], ["Nexans H07Z1-K", "Premium", "#E31837", "#0F172A", "slash", "France", "Halogen-free low-smoke (LSZH) architectural building wires rated for critical infrastructure.", "cable"], ["Polycab", "Premium", "#D71920", "#1E293B", "wave", "India", "Green Wire+ FR-LSH/HFFR 99.97% pure electrolytic copper wiring with high heat ampacity.", "cable"], ["Havells", "Premium", "#E31837", "#111827", "box", "India", "LifeLine Plus S3 HRFR-LSH zero-halogen cables engineered for high-load fire safety.", "cable"], ["KEI Industries", "Semi-Premium", "#004B87", "#F59E0B", "hex", "India", "Conflame Green+ ZHFR house wires, armoured HT/LT underground cables & solar DC lines.", "cable"], ["RR Kabel", "Semi-Premium", "#E11D48", "#0F172A", "ring", "India", "Firex LS0H & Superex FR copper cables with BASEC & RoHS lead-free certifications.", "cable"], ["Finolex Cables", "Semi-Premium", "#0072BC", "#E31837", "wing", "India", "Flame-retardant FRLS-H PVC insulated copper coils (90m) with consistent gauge purity.", "cable"], ["V-Guard", "Semi-Premium", "#F59E0B", "#1E293B", "diamond", "India", "Haigor & Steelo HRFR/FRLS copper wires tested for tropical heat & rodent resistance.", "cable"], ["Anchor Panasonic", "Decent", "#005596", "#38BDF8", "arc", "Japan", "Advance FR/FRLS multi-strand house wiring paired with coordinated modular switchgear.", "cable"], ["Apar Industries", "Decent", "#0F766E", "#10B981", "tri", "India", "E-beam irradiated Anushakti cables delivering superior overload thermal endurance.", "cable"], ["Lapp India", "Decent", "#EA580C", "#1E293B", "grid", "Germany", "ÖLFLEX® industrial control, solar & zero-halogen building automation wiring.", "cable"], ["Legrand Cables", "Decent", "#DC2626", "#475569", "bar", "France", "LCS³ structured data, fiber & smart building wiring matching architectural power grids.", "cable"], ["Plaza Cables", "Value", "#1D4ED8", "#93C5FD", "box", "India", "ISI-marked FR/FRLS house wiring coils & flexible appliance cords for value builds.", "cable"], ["Standard Wires", "Value", "#B91C1C", "#475569", "ring", "India", "Reliable Havells-group value building wires suited for residential lighting circuits.", "cable"], ["Orbit Cables", "Value", "#047857", "#6EE7B7", "wave", "India", "Cost-effective multi-strand copper wiring & coaxial/LAN bundles for everyday projects.", "cable"], ["Precision Wires", "Value", "#52525B", "#A1A1AA", "slash", "India", "Economical ISI-certified PVC-insulated copper wire coils for general distribution.", "cable"]]}, {"id": "plaster", "name": "Plastering Materials", "short": "Plastering", "zone": "ceiling", "icon": "layers", "desc": "Impact-rated Habito boards, fire/moisture gypsum, skim coats & putty", "top2": ["Knauf Diamant", "Gyproc Habito"], "brands": [["Knauf Diamant", "Premium", "#005596", "#38BDF8", "diamond", "Germany", "Hard-gypsum DFH2IR board combining heavy load impact resistance, fire rating & acoustic mass.", "plaster"], ["Gyproc Habito", "Premium", "#00539B", "#E4002B", "arc", "Saint-Gobain", "Ultra-strong gypsum board supporting 15–30 kg direct screw loads with superior sound isolation.", "plaster"], ["Siniat", "Premium", "#C8102E", "#1E293B", "bar", "Etex", "LaDura high-impact & fire-rated drywall systems engineered for hospitals, hotels & towers.", "plaster"], ["USG Boral", "Premium", "#004687", "#F59E0B", "hex", "Global", "Sheetrock® lightweight gypsum boards & jointing compounds delivering smooth Level-5 finishes.", "plaster"], ["Birla White", "Semi-Premium", "#B91C1C", "#1E293B", "wing", "India", "White cement wall putty & Levelplast skim coat delivering bright, damp-resistant base walls.", "plaster"], ["JK Cement Putty", "Semi-Premium", "#004B87", "#EAB308", "ring", "India", "Waterproof wall putty & gypsum plaster formulated for ultra-smooth, low-shrink interiors.", "plaster"], ["Elite Plaster", "Semi-Premium", "#0F766E", "#10B981", "box", "India", "High-purity vermiculite & perlite one-coat machine-applied gypsum plaster (13–15 min set).", "plaster"], ["Everest Boards", "Semi-Premium", "#1D4ED8", "#94A3B8", "grid", "India", "Moisture- & fire-resistant fiber cement boards for wet areas, soffits & exterior backing.", "plaster"], ["Shera Board", "Decent", "#047857", "#34D399", "slash", "Thailand", "Autoclaved fiber-cement drywalls & ceiling planks built for tropical humidity resistance.", "plaster"], ["HIL Aerocon", "Decent", "#991B1B", "#374151", "tri", "India", "Pre-cured sandwich drywall panels for fast-track acoustic commercial office partitions.", "plaster"], ["Buildon Gypsum", "Decent", "#334155", "#0EA5E9", "wave", "India", "Stucco-grade bagged gypsum plaster & cornice moulding compounds for smooth ceilings.", "plaster"], ["Sakarni", "Decent", "#B45309", "#1E293B", "bar", "India", "Widely used one-coat gypsum plaster & acrylic wall putty for residential finishing.", "plaster"], ["Trimurti", "Value", "#0E7490", "#2DD4BF", "box", "India", "Economical POP, gypsum plaster & wall care putty tailored for mass housing projects.", "plaster"], ["Vans Gypsum", "Value", "#4338CA", "#818CF8", "ring", "India", "Cost-effective radiant white gypsum plaster bags for rapid interior skim coating.", "plaster"], ["Asian Putty", "Value", "#15803D", "#4ADE80", "grid", "India", "Budget-friendly interior/exterior acrylic putty ensuring uniform primer adhesion.", "plaster"], ["BuildCare", "Value", "#52525B", "#A1A1AA", "slash", "India", "Standard value cementitious base plaster & crack-fill jointing compounds.", "plaster"]]}];
const BRAND_DOMAINS = {"Schüco": "schueco.com", "Reynaers": "reynaers.com", "TOSTEM": "tostemindia.com", "Eternia": "eterniawindows.com", "Fenesta": "fenesta.com", "Deceuninck": "deceuninck.com", "aluplast": "aluplast.net", "Weatherseal": "weatherseal.in", "AIS Windows": "aiswindows.com", "Alteza": "alteza.in", "Encraft": "encraft.in", "Renomate": "renomate.in", "Aparna Venster": "aparnavenster.com", "Simta Astrix": "simtaastrix.com", "Prominance": "prominance.com", "Sudhakar": "sudhakarpipes.com", "Phifer": "phifer.com", "Saint-Gobain ADFORS": "adfors.com", "Bettio": "bettio.it", "Centor": "centor.com", "Pella Screen": "pella.com", "Andersen TruScene": "andersenwindows.com", "Freedom Screens": "freedomscreens.com.au", "Genius Screens": "geniusscreens.com", "ScreenGuard": "screenguard.com.au", "Q-railing": "q-railing.com", "Jindal Stainless": "jindalstainless.com", "Sadev": "sadev.com", "C.R. Laurence": "crlaurence.com", "Ozone Architectural": "ozone.in", "Ozone Grills": "ozone.in", "DormaKaba": "dormakaba.com", "Enox": "enox.in", "McNICHOLS": "mcnichols.com", "Hafele": "hafeleindia.com", "Hafele Security": "hafeleindia.com", "Kich": "kichindia.com", "Kich Security": "kichindia.com", "Vetrotech": "vetrotech.com", "Asian Paints": "asianpaints.com", "Dulux": "dulux.in", "Jotun": "jotun.com", "Sherwin-Williams": "sherwin-williams.com", "Berger Paints": "bergerpaints.com", "Kansai Nerolac": "nerolac.com", "Birla Opus": "birlaopus.com", "Nippon Paint": "nipponpaint.co.in", "Benjamin Moore": "benjaminmoore.com", "Indigo Paints": "indigopaints.com", "JSW Paints": "jswpaints.in", "Shalimar Paints": "shalimarpaints.com", "British Paints": "britishpaints.in", "Snowcem Paints": "snowcempaints.com", "Sheenlac": "sheenlac.in", "Gem Paints": "gempaints.com", "iGuzzini": "iguzzini.com", "Flos Architectural": "flos.com", "Lutron": "lutron.com", "Artemide": "artemide.com", "Philips CoreLine": "lighting.philips.com", "Zumtobel": "zumtobel.com", "Vibia": "vibia.com", "ERCO": "erco.com", "Jaquar Lighting": "jaquar.com", "Havells": "havells.com", "Wipro Lighting": "wiprolighting.com", "Rlite India": "rliteindia.com", "Crompton": "crompton.co.in", "Bajaj Electricals": "bajajelectricals.com", "Syska LED": "syska.co.in", "Surya Roshni": "surya.co.in", "KOHLER": "kohler.com", "GROHE": "grohe.com", "TOTO": "toto.com", "Geberit": "geberit.com", "Hansgrohe": "hansgrohe.com", "Duravit": "duravit.com", "Villeroy & Boch": "villeroy-boch.com", "Laufen": "laufen.com", "Jaquar": "jaquar.com", "Roca": "roca.com", "Nobili": "nobili.it", "CERA": "cera-india.com", "Hindware": "hindware.com", "Parryware": "parryware.in", "Kerovit": "kerovit.com", "Prayag": "prayagindia.com", "Cosentino Dekton": "cosentino.com", "Porcelanosa": "porcelanosa.com", "Florim Magnum": "florim.com", "Iris Ceramica": "irisceramica.com", "Kajaria Eternity": "kajariaceramics.com", "Simpolo Vitrified": "simpolo.net", "RAK Ceramics": "rakceramics.com", "Nitco": "nitco.in", "Somany Ceramics": "somanyceramics.com", "Qutone": "qutoneceramic.com", "Asian Granito": "aglasiangranito.com", "Johnson Tiles": "hrjindia.com", "Varmora Granito": "varmora.com", "Orientbell": "orientbell.com", "Rollence Granito": "rollence.in", "Lycos Ceramic": "lycosceramic.com", "Hörmann": "hormann.com", "Mikasa Doors": "mikasadoors.com", "Barausse": "barausse.com", "Dierre": "dierre.com", "CenturyDoors": "centuryply.com", "Greenply Doors": "greenply.com", "Tata Pravesh": "tatapravesh.com", "Godrej Interio": "godrejinterio.com", "Wesmarc": "wesmarcdoors.com", "Merino Doors": "merinolaminates.com", "Durian Doors": "durian.in", "Jacsons Veneer": "jacsonsveneers.com", "Tufwud": "tufwud.com", "Abista Doors": "abistadoors.com", "Duro Doors": "duroply.in", "ASSA ABLOY": "assaabloy.com", "Ecophon": "ecophon.com", "Armstrong Ceilings": "armstrongceilings.com", "Rockfon": "rockfon.com", "Knauf AMF": "knauf.com", "IAC Acoustics": "iacacoustics.com", "Gyproc Rigitone": "gyproc.in", "Hunter Douglas": "hunterdouglas.com", "Anutone": "anutone.com", "Owa Ceilings": "owa.de", "Kinetics Noise": "kineticsnoise.com", "Autex Acoustics": "autexacoustics.com", "Trespa Meteon": "trespa.com", "ALUCOBOND": "alucobond.com", "ALPOLIC": "alpolic.com", "Fundermax": "fundermax.com", "NBK Terracotta": "nbk.de", "Aludecor": "aludecor.com", "VIVA ACP": "vivaacp.com", "Eurobond": "eurobondacp.com", "Alstone": "alstoneindia.com", "Everest Rapicon": "everestind.com", "E3 ACP": "e3acp.com", "Virgo ACP": "virgolaminates.com", "Geberit Silent-db20": "geberit.com", "Uponor AquaPEX": "uponor.com", "Viega": "viega.com", "Rehau Rautitan": "rehau.com", "Astral Pipes": "astralpipes.com", "Ashirvad Pipes": "ashirvad.com", "Supreme Industries": "supreme.co.in", "Finolex Pipes": "finolexpipes.com", "Prince Pipes": "princepipes.com", "APL Apollo Pipes": "apollopipes.com", "Vectus": "vectus.in", "Ajay Pipes": "ajaypipes.com", "Jain Irrigation": "jains.com", "Kisan Group": "kisangroup.com", "Skipper Pipes": "skipperlimited.com", "Star Pipes": "starpipes.in", "Knauf Diamant": "knauf.com", "Gyproc Habito": "gyproc.in", "Siniat": "siniat.com", "USG Boral": "usg.com", "Birla White": "birlawhite.com", "JK Cement Putty": "jkcement.com", "Everest Boards": "everestind.com", "Shera Board": "shera.com", "HIL Aerocon": "hil.in", "Sakarni": "sakarni.com", "Trimurti": "trimurtiproducts.com", "Prysmian FP200 Gold": "prysmian.com", "Nexans H07Z1-K": "nexans.com", "Polycab": "polycab.com", "KEI Industries": "kei-ind.com", "RR Kabel": "rrkabel.com", "Finolex Cables": "finolex.com", "V-Guard": "vguard.in", "Anchor Panasonic": "lsin.panasonic.com", "Apar Industries": "apar.com", "Lapp India": "lapp.com", "Legrand Cables": "legrand.co.in", "Plaza Cables": "plazacables.in", "Standard Wires": "standardelectricals.com", "Orbit Cables": "orbitcables.com", "Precision Wires": "precisionwires.com"};

// Camera zoom focus presets per category + sub-zone (percent origin x,y + scale)
const ZONE_CAMERA = {
  windows: { x: 44, y: 42, s: 1.55, subs: [{"k":"frame","label":"Window Frame"},{"k":"glass","label":"Glazing / Tint"},{"k":"mesh","label":"Insect Mesh"}] },
  paints: { x: 64, y: 36, s: 1.5, subs: [{"k":"walls","label":"Main Walls"},{"k":"ceiling","label":"Soffit / Ceiling"}] },
  lighting: { x: 50, y: 24, s: 1.65, subs: [{"k":"lights","label":"Recessed / Linear LED"},{"k":"cove","label":"Cove Warmth"}] },
  meshes: { x: 44, y: 44, s: 1.75, subs: [{"k":"mesh","label":"Mesh Weave"}] },
  grills: { x: 52, y: 48, s: 1.7, subs: [{"k":"grills","label":"Safety Grills"}] },
  tiles: { x: 42, y: 78, s: 1.55, subs: [{"k":"floor","label":"Floor Tiles"},{"k":"walltile","label":"Wall Tiles"}] },
  railings: { x: 54, y: 48, s: 1.7, subs: [{"k":"railings","label":"Balustrade Glass"},{"k":"handrail","label":"Top Rail"}] },
  doors: { x: 78, y: 58, s: 1.75, subs: [{"k":"door","label":"Door Leaf"},{"k":"frame","label":"Hardware"}] },
  acoustic: { x: 56, y: 22, s: 1.55, subs: [{"k":"ceiling","label":"Acoustic Ceiling"},{"k":"door","label":"Acoustic Door"}] },
  facades: { x: 26, y: 36, s: 1.5, subs: [{"k":"facade","label":"Cladding Elevation"}] },
  sanitary: { x: 50, y: 66, s: 1.65, subs: [{"k":"sanitary","label":"PVD Fixtures & WC"}] },
  plumbing: { x: 48, y: 68, s: 1.4, subs: [{"k":"sanitary","label":"Concealed Zones"}] },
  cables: { x: 50, y: 26, s: 1.4, subs: [{"k":"lights","label":"Lighting Circuits"}] },
  plaster: { x: 64, y: 34, s: 1.5, subs: [{"k":"walls","label":"Wall Skim Coat"},{"k":"ceiling","label":"Ceiling Board"}] }
};

const TYPOLOGIES = {
  villa: {
    label: "Luxury Contemporary Villa", short: "Villa",
    masks: {
      walls: "M168,260 L416,138 L416,320 L168,468 Z M416,138 L1000,262 L1000,320 L416,225 Z M1088,215 L1405,270 L1405,465 L1088,430 Z",
      facade: "M900,210 L1145,195 L1145,565 L900,565 Z M638,248 L742,272 L742,462 L638,448 Z",
      windows: "M418,225 L985,318 L985,485 L418,462 Z M380,480 L988,492 L988,675 L380,685 Z M1148,305 L1295,335 L1295,480 L1148,465 Z",
      railing: "M418,370 L985,412 L985,486 L418,465 Z M1148,415 L1295,435 L1295,490 L1148,472 Z",
      floor: "M0,690 L1600,670 L1600,900 L0,900 Z",
      door: "M1145,512 L1265,518 L1265,675 L1145,678 Z",
      lights: [[460,248],[610,275],[770,300],[920,320],[1210,310],[520,510],[710,512],[890,515]]
    }
  },
  tower: {
    label: "Commercial Glass Tower", short: "Tower",
    masks: {
      walls: "M350,0 L1250,0 L1320,760 L300,760 Z",
      facade: "M365,620 L1120,435 L1335,580 L1085,680 L380,695 Z",
      windows: "M420,0 L1210,0 L1255,540 L375,610 Z M470,610 L1120,545 L1120,745 L470,745 Z",
      railing: "M470,680 L1120,660 L1120,700 L470,715 Z",
      floor: "M0,745 L1600,745 L1600,900 L0,900 Z",
      door: "M735,638 L940,638 L940,745 L735,745 Z",
      lights: [[670,585],[790,565],[920,545],[1050,520],[1145,545]]
    }
  },
  hotel: {
    label: "Boutique Resort Hotel", short: "Hotel",
    masks: {
      walls: "M0,185 L730,315 L730,685 L0,695 Z M905,115 L1600,0 L1600,660 L905,660 Z",
      facade: "M0,185 L220,225 L220,675 L0,685 Z M905,115 L1600,0 L1600,150 L905,240 Z",
      windows: "M225,305 L665,345 L665,645 L225,650 Z M965,245 L1540,165 L1540,625 L965,630 Z",
      railing: "M225,395 L665,420 L665,465 L225,455 Z M965,345 L1540,305 L1540,360 L965,395 Z",
      floor: "M0,695 L1600,675 L1600,900 L0,900 Z",
      door: "M1380,410 L1505,410 L1505,630 L1380,630 Z",
      lights: [[340,340],[540,360],[1080,255],[1270,225],[1460,195]]
    }
  },
  suite: {
    label: "Penthouse Living Suite", short: "Suite",
    masks: {
      walls: "M1135,160 L1600,145 L1600,695 L1135,660 Z",
      facade: "M125,180 L1080,315 L1080,655 L125,685 Z",
      windows: "M125,180 L1055,335 L1055,610 L125,665 Z",
      railing: "M125,525 L1055,535 L1055,575 L125,580 Z",
      floor: "M0,665 L1600,690 L1600,900 L0,900 Z",
      door: "M1315,175 L1545,175 L1545,675 L1315,665 Z",
      ceiling: "M170,0 L1600,0 L1600,175 L170,130 Z",
      lights: [[340,120],[580,150],[820,175],[1040,195],[1360,140]]
    }
  },
  spa: {
    label: "Wellness Spa & Bath", short: "Spa & Bath",
    masks: {
      walls: "M0,0 L455,215 L455,795 L0,900 Z M800,155 L1600,0 L1600,820 L800,720 Z",
      facade: "M805,155 L1200,125 L1200,725 L805,710 Z",
      windows: "M455,215 L800,215 L800,710 L455,715 Z",
      railing: "M900,130 L1210,130 L1210,725 L900,725 Z",
      floor: "M0,710 L1600,710 L1600,900 L0,900 Z",
      sanitary: "M270,565 L615,565 L615,755 L270,755 Z M1105,535 L1245,535 L1245,695 L1105,695 Z M1265,435 L1560,435 L1560,575 L1265,575 Z",
      ceiling: "M0,0 L1600,0 L1600,155 L0,155 Z",
      lights: [[465,105],[740,105],[1050,105],[1380,105]]
    }
  },
  studio: {
    label: "Acoustic Boardroom / Studio", short: "Boardroom",
    masks: {
      walls: "M1085,200 L1600,150 L1600,795 L1085,685 Z",
      facade: "M540,260 L1085,260 L1085,565 L540,565 Z",
      windows: "M0,70 L500,255 L500,665 L0,900 Z",
      railing: "M0,450 L500,455 L500,500 L0,520 Z",
      floor: "M0,665 L1600,665 L1600,900 L0,900 Z",
      door: "M1335,205 L1525,180 L1525,790 L1335,715 Z",
      ceiling: "M145,0 L1600,0 L1600,200 L145,260 Z",
      lights: [[460,115],[760,145],[1040,145],[620,210],[890,210]]
    }
  }
};

// Brand-unique catalog overrides (real researched series, shade codes, ratings & palettes!)
const BRAND_SPECIALS = {
  "Schüco": { series: [["ASE 60 Lift & Slide", "60mm depth · 250kg leaf · Uw 1.17 W/m²K"], ["ASE 80.HI Panorama", "80mm depth · 30mm interlock · 500kg leaf · Uw 1.0"], ["AWS 75.SI+ Casement", "75mm thermal break · RC2/RC3 · Uf 1.2 W/m²K"]] },
  "Reynaers": { series: [["MasterPatio Standard", "Uw 1.2 · Class 4 (600Pa) · E1200 Water · 600kg vent"], ["HiFinity Minimalist Slider", "Ultra-slim motorized interlock · 3500mm height"], ["MasterLine 8 HI", "High-insulation architectural casement & pivot"]] },
  "Fenesta": { series: [["uPVC 3-Track Monsoon Slider", "70mm multi-chamber · Double-drainage sill"], ["uPVC Casement (Heavy)", "47–55kg sash · 5–44mm glazing · 2500mm ht"], ["System Aluminium Slider", "Thermal slimline frame · Hurricane bar option"]] },
  "Deceuninck": { series: [["Zendow 70mm 5-Chamber", "Uf 1.2–1.3 W/m²K · 44 dB acoustic · RC2"], ["Legend 76mm Triple-Seal", "Passive-house thermal glazing up to 52mm"]] },
  "aluplast": { series: [["IDEAL 4000 (70mm)", "5-chamber · Uf 1.3 / Uw 0.76 · 45 dB"], ["IDEAL 8000 (85mm)", "6-chamber · 3 seals · Uw 0.67 W/m²K"], ["Aluskin® Hybrid Clad", "uPVC thermal core + aluminium exterior shell"]] },
  "Asian Paints": {
    series: [["Royale Wall Base Coat (Primer)", "Alkali-resistant · High holdout · 130 sq ft/L"], ["Royale Glitz Ultra Sheen", "10,000+ scrub cycles · 260–280 sq ft/L · 8-yr warranty"], ["Royale Glitz Ultra Matt", "Dead-flat velvet · Teflon stain-guard · <50 g/L VOC"], ["Nilaya Arc Textures", "Handcrafted lime, stone & metallic accent finishes"]],
    finishes: [
      ["Ice Crystal", "#EEF2F3", "sheen", "AP 8444"], ["Cream Pie", "#F0E6D2", "sheen", "AP L152"], ["Raw Cotton", "#EAE3D5", "sheen", "AP 8459"],
      ["Blue Light", "#AFC4D4", "sheen", "AP 7531"], ["Sonnet Mist", "#D5CCC2", "sheen", "AP L146"], ["Dreamy Night", "#2B3544", "sheen", "AP L159"],
      ["Pebble White", "#E1DDD6", "plaster", "AP L136"], ["Pale Sisal", "#CFC3B2", "plaster", "AP L155"], ["Sugared Nut", "#9C7A5B", "plaster", "AP L126"]
    ]
  },
  "Dulux": {
    series: [["Velvet Touch Diamond Glo", "High-sheen · 10.2–13.9 sqm/L · Zero added lead/Hg"], ["Velvet Touch Pearl Glo", "Mid-sheen stain resistant · Anti-bacterial"], ["Weathershield Powerflexx", "Crack-bridging elastomeric exterior shield"]],
    finishes: [
      ["Morning Glory", "#F3EEE4", "sheen", "DL 09YY"], ["Misty Harbour", "#8EA3B0", "sheen", "DL 30BB"], ["Urban Taupe", "#A89B8C", "sheen", "DL 10YR"],
      ["Terracotta Glow", "#B56747", "plaster", "DL 60YR"], ["Soft Eucalyptus", "#94A899", "sheen", "DL 50GY"], ["Charcoal Slate", "#31363E", "sheen", "DL 00NN"]
    ]
  },
  "Jotun": {
    series: [["Fenomastic Wonderwall Lux", "Gloss 3–5 @60° · VOC 4 g/L · Class 1 scrub"], ["Jotashield ColourExtreme", "ASTM heat reflective exterior · 12-yr UV lock"]],
    finishes: [
      ["Nordic Breeze", "#E3E7E8", "sheen", "JT 1931"], ["Silky Linen", "#DFD6C7", "sheen", "JT 10678"], ["Warm Sand", "#C8B8A2", "plaster", "JT 1140"],
      ["Fjord Blue", "#5E7C8E", "sheen", "JT 5249"], ["Green Leaf", "#5F7260", "sheen", "JT 8469"], ["Elegant Charcoal", "#3B3E42", "sheen", "JT 1434"]
    ]
  },
  "Sherwin-Williams": {
    series: [["Emerald® Zero-VOC Matte", "40% volume solids · GREENGUARD Gold · 350–400 sq ft/gal"], ["Emerald® Designer Satin", "Anti-microbial mildew shield · Ultimate hide"]],
    finishes: [
      ["Accessible Beige", "#D1C7B8", "sheen", "SW 7036"], ["Agreeable Gray", "#D0CCC1", "sheen", "SW 7029"], ["Repose Gray", "#CCC9C0", "sheen", "SW 7015"],
      ["Alabaster", "#F2EFE9", "sheen", "SW 7008"], ["Evergreen Fog", "#8E9689", "sheen", "SW 9130"], ["Iron Ore", "#434341", "sheen", "SW 7069"]
    ]
  },
  "KOHLER": { series: [["Numi 2.0 Intelligent WC", "120V/15A · 100-flush backup · Heated seat & bidet"], ["Veil Wall-Hung Smart", "Sculptural rimless porcelain · Concealed tank"], ["Vibrant PVD Faucets", "Brushed Moderne Brass / Matte Black / Titanium"]] },
  "GROHE": {
    series: [["Allure Brilliant PVD", "5 L/min EcoJoy · Sound Class 1 · Precision cartridge"], ["Essence SmartControl", "Concealed thermostatic rain & cascade shower"]],
    finishes: [
      ["Cool Sunrise", "#D4AF37", "metal", "GL1 PVD"], ["Warm Sunset", "#B76E79", "metal", "DA1 PVD"], ["Hard Graphite", "#4A4E54", "metal", "AL1 PVD"],
      ["Phantom Black", "#1A1C20", "metal", "KF0 PVD"], ["Supersteel Brushed", "#B0B7BE", "metal", "DC1 Inox"], ["StarLight Chrome", "#E2E6EA", "metal", "001"]
    ]
  },
  "TOTO": { series: [["Neorest NX1 Dual-Flush", "3.8/3.0 LPF Tornado Flush · Cefiontect · EWATER+"], ["Washlet G400 Integrated", "Instant warm water · Auto lid & deodorizer"]] },
  "Cosentino Dekton": {
    series: [["Dekton® Ultra-Compact 12/20mm", "3200×1440 / Jumbo 3300×1630mm · UV & thermal proof"], ["Dekton® Slim 4mm Cladding", "Featherweight wall, furniture & facade slab"]],
    finishes: [
      ["Polar Pure", "#F1F0EC", "marble", "DK Matte"], ["Albarium Velvet", "#E3DDD3", "marble", "DK Velvet"], ["Ceppo Stone", "#8C8F8D", "marble", "DK Grip"],
      ["Kreta Concrete", "#7E7A74", "plaster", "DK Matte"], ["Domoos Black", "#232528", "marble", "DK X-Gloss"]
    ]
  },
  "Trespa Meteon": {
    series: [["Meteon® Uni Colours", "6/8/10/13mm EBC-cured HPL · 10+ yr colour stability"], ["Meteon® Lumen Diffuse/Specular", "Controlled daylight reflection rainscreen"]],
    finishes: [
      ["Athens White", "#F0F2F5", "sheen", "L0500"], ["Italian Greige", "#B6AEA4", "marble", "L0700"], ["Metropolis Black", "#24272C", "metal", "L9000"], ["Architectural Ochre", "#B9853B", "plaster", "A06.3.5"]
    ]
  },
  "ALUCOBOND": { series: [["ALUCOBOND® A2", "EN 13501-1 Class A2-s1, d0 · 3mm (5.9) / 4mm (7.6 kg/m²)"], ["ALUCOBOND® PLUS", "FR mineral core · EN AW 5005 alloy · PVDF finish"]] },
  "iGuzzini": { series: [["Laser Blade® Recessed", "120–129 lm/W · CRI 95–97 (R9=92) · 50,000h L90 B10"], ["Blade R Architectural Ring", "Zero-glare micro-optics · DALI-2 compatible"]] },
  "Philips CoreLine": { series: [["CoreLine Panel RC132V", "140–160 lm/W · 3100–4300 lm · DALI-2 smart"], ["CoreLine Waterproof WT120C", "IP65/IP66 wet-zone commercial linear"]] },
  "Flos Architectural": { series: [["Zero Track® Atom 90/120", "10.5W · 1050 lm (2700K) / 1150 lm (3000K) · CRI 90"], ["Running Magnet 2.0", "Flush architectural ceiling & wall track"]] },
  "Lutron": { series: [["HomeWorks® Digital 0.1%", "100%–0.1% flicker-free · Class A silent @24 dBA"], ["RadioRA 3 Wireless", "Scene presets · 0.25W ultra-low standby"]] }
};

// Deterministic per-brand hash so even unlisted brands get distinct series labels, shade codes & palettes (NEVER identical across brands!)
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}

function getBrandOptions(catId, brand) {
  const [name, tier, c1, c2, shape, origin, tech, kind] = brand;
  const spec = BRAND_SPECIALS[name];
  const h = hashStr(name + '|' + catId);
  const codePrefix = name.replace(/[^A-Za-z]/g,'').slice(0,2).toUpperCase();

  if (spec && spec.finishes && spec.series) {
    return {
      platforms: catId === 'windows' ? (kind === 'both' ? ['uPVC Systems','Aluminium Systems'] : kind === 'upvc' ? ['uPVC Systems'] : ['Aluminium Systems']) : [tier + ' Grade', 'Architectural Spec'],
      series: spec.series.map(x => ({ name: x[0], spec: x[1] })),
      finishes: spec.finishes.map(f => ({ name: f[0], hex: f[1], tex: f[2], code: f[3] })),
      extras: categoryExtras(catId)
    };
  }

  const basePalettes = {
    windows: [
      ["Jet Obsidian", "#1B1F27", "metal"], ["Anthracite Slate", "#383E46", "metal"], ["Alpine White", "#F1F5F9", "sheen"],
      ["Champagne Anodized", "#C2B280", "metal"], ["Golden Oak Foil", "#9A6B32", "wood"], ["Dark Walnut Foil", "#4A2E1B", "wood"],
      ["Mahogany Grain", "#5C2618", "wood"], ["Bronze PVD", "#6F5B3E", "metal"]
    ],
    paints: [
      ["Porcelain Pearl", "#F1F0EC", "sheen"], ["Warm Linen", "#E8DEC9", "sheen"], ["Mineral Greige", "#C4BCB0", "sheen"],
      ["Eucalyptus Mist", "#8CA391", "sheen"], ["Nordic Fjord", "#64849B", "sheen"], ["Sienna Terracotta", "#B45E3E", "plaster"],
      ["Golden Ochre", "#C49547", "plaster"], ["Obsidian Matte", "#292E36", "sheen"]
    ],
    tiles: [
      ["Statuario Silk", "#F0EEE9", "marble"], ["Calacatta Gold", "#E5D8BC", "marble"], ["Travertine Sand", "#CEBC9C", "marble"],
      ["Ceppo Grey", "#939693", "marble"], ["Pietra Concrete", "#767068", "plaster"], ["Verde Alpi", "#345C49", "marble"],
      ["Basalt Slate", "#494D52", "marble"], ["Nero Marquina", "#202327", "marble"]
    ],
    lighting: [
      ["2700K Warm Lounge", "#FFC978", "sheen"], ["3000K Warm White", "#FFDFAD", "sheen"], ["3500K Soft Neutral", "#FFF0D6", "sheen"],
      ["4000K Gallery White", "#F5F7FA", "sheen"], ["5000K Daylight", "#CFE6FF", "sheen"], ["Matte Black Housing", "#1F232A", "metal"], ["Brushed Brass Trim", "#C5A059", "metal"]
    ],
    sanitary: [
      ["Brushed PVD Gold", "#D4AF37", "metal"], ["Rose Copper PVD", "#B76E79", "metal"], ["Hard Graphite", "#43464B", "metal"],
      ["Phantom Black", "#1A1C20", "metal"], ["Supersteel Inox", "#B0B7BE", "metal"], ["Alpine Ceramic", "#F7F8FA", "sheen"]
    ],
    facades: [
      ["Metropolis Charcoal", "#282C33", "metal"], ["Pure Chalk White", "#F0F2F5", "sheen"], ["Italian Greige", "#B6AEA4", "marble"],
      ["Teak Rainscreen", "#8B5A2B", "wood"], ["Corten Terracotta", "#9E4F33", "plaster"], ["Silver PVDF", "#C7C3B8", "metal"]
    ],
    doors: [
      ["Smoked Oak", "#6B4E37", "wood"], ["Ash Blonde", "#C8AE8C", "wood"], ["Black Walnut", "#432D22", "wood"],
      ["Heritage Teak", "#7F522B", "wood"], ["Royal Mahogany", "#5C2A1E", "wood"], ["Matte Charcoal Lacquer", "#2E3239", "sheen"]
    ],
    acoustic: [
      ["Graphite PET Felt", "#3F444C", "acoustic"], ["Warm Sand Mineral", "#D8D1C5", "acoustic"], ["Sage Acoustic", "#7A9182", "acoustic"],
      ["Smoked Oak Baffle", "#6B4E37", "wood"], ["Chalk Micro-Perf", "#ECEBE6", "acoustic"], ["Navy Felt", "#2F3E56", "acoustic"]
    ],
    meshes: [
      ["Charcoal 18×14", "#2A2D32", "mesh"], ["Titanium Grey", "#7D8590", "mesh"], ["Obsidian SS316", "#14161A", "mesh"],
      ["Solar Bronze", "#5C4A38", "mesh"], ["Bright Ivory", "#DCD9D0", "mesh"]
    ],
    grills: [
      ["Matte Black SS316", "#1B1F27", "metal"], ["Satin Stainless 316L", "#B8C0C8", "metal"], ["Champagne Gold PVD", "#C5A059", "metal"],
      ["Anthracite Powder Coat", "#3B4048", "metal"], ["Bronze Laser-Cut", "#6E5741", "metal"]
    ],
    railings: [
      ["Low-Iron Extra Clear", "#DCEEF2", "glass"], ["Smoked Grey Glass", "#5B6470", "glass"], ["Bronze Laminated", "#6B5847", "glass"],
      ["Brushed SS316", "#B8C0C8", "metal"], ["Matte Black Rail", "#1D2026", "metal"], ["Champagne PVD", "#C5A059", "metal"]
    ],
    plumbing: [
      ["Acoustic Blue dB20", "#1D4E89", "sheen"], ["Thermal Ivory CPVC", "#E6DEC8", "sheen"], ["Fusion Green PPR-C", "#2E7D32", "sheen"],
      ["Barrier White PEX-a", "#ECEFF1", "sheen"], ["Industrial Grey uPVC", "#64748B", "sheen"]
    ],
    cables: [
      ["Phase Red FRLS", "#DC2626", "cable"], ["Phase Yellow FRLS", "#EAB308", "cable"], ["Phase Blue FRLS", "#2563EB", "cable"],
      ["Earth Green ZHFR", "#16A34A", "cable"], ["Neutral Black LSZH", "#1E222B", "cable"], ["Armoured XLPE", "#374151", "cable"]
    ],
    plaster: [
      ["Level-5 White Skim", "#F5F5F2", "plaster"], ["Moisture Green MR", "#8EB88E", "acoustic"], ["Fire-Shield Rose FR", "#D19898", "acoustic"],
      ["Micro-Cement Taupe", "#BEB6AA", "marble"], ["Warm Lime Stucco", "#DFD5C5", "plaster"], ["Venetian Graphite", "#545860", "marble"]
    ]
  };

  const raw = basePalettes[catId] || basePalettes.paints;
  // Rotate & stamp unique brand codes so each brand has its own distinct catalog feel!
  const rot = h % raw.length;
  const finishes = raw.slice(rot).concat(raw.slice(0, rot)).map((f, i) => ({
    name: `${f[0]}`,
    hex: f[1],
    tex: f[2],
    code: `${codePrefix}-${100 + ((h + i * 37) % 890)}`
  }));

  const series = spec && spec.series
    ? spec.series.map(x => ({ name: x[0], spec: x[1] }))
    : [
        { name: `${name.split(' ')[0]} Prime Architectural`, spec: `${origin} · ${tier} specification grade · Verified warranty` },
        { name: `${name.split(' ')[0]} Pro Series II`, spec: `Enhanced thermal/acoustic rating · Low maintenance finish` },
        { name: `${name.split(' ')[0]} Project Core`, spec: `Optimized commercial & residential build profile` }
      ];

  const platforms = catId === 'windows'
    ? (kind === 'both' ? ['uPVC Systems','Aluminium Systems'] : kind === 'upvc' ? ['uPVC Systems'] : ['Aluminium Systems'])
    : [tier + ' Series', 'Technical Submittal'];

  return { platforms, series, finishes, extras: categoryExtras(catId) };
}

function categoryExtras(catId) {
  if (catId === 'windows') return [
    { label: "Glass Options", items: ["Clear Low-E DGU (24mm)","Solar-Control Blue Tint","Bronze Reflective","Acoustic Laminated 13.52mm","Triple Glazed Argon"] },
    { label: "Track & Opening", items: ["2-Track Slider","3-Track + Mesh","Flush Lift & Slide","Casement","Tilt & Turn","Bi-Fold"] },
    { label: "Mesh Type", items: ["Pleated Fiberglass","SS316 Coastal Security","Retractable Roller","No Mesh"] }
  ];
  if (catId === 'paints') return [
    { label: "Surface Texture", items: ["Smooth Roller","Fine Micro-Velvet","Brushed Lime","Travertine Plaster","Metallic Silk"] },
    { label: "VOC / Grade", items: ["Zero / Ultra-Low VOC","Anti-Fungal Shield","Class 1 Wet Scrub","Solar Reflective"] }
  ];
  if (catId === 'tiles') return [
    { label: "Application", items: ["Floor Tiles / Slabs","Wall Tiles / Cladding","Outdoor R11 Deck"] },
    { label: "Surface Finish", items: ["High-Gloss Polish","Satin Lappato","Architectural Matte","Honed R10","Grip R11"] }
  ];
  if (catId === 'lighting') return [
    { label: "Control / Dimming", items: ["DALI-2 Digital","0.1% Flicker-Free Phase","Casambi Wireless","Matter Smart"] },
    { label: "Beam Angle", items: ["15° Spot","24° Medium","36° Flood","60° Wide Diffuse"] }
  ];
  return [
    { label: "Specification Grade", items: ["Residential Luxury","Commercial Heavy Duty","Coastal / Marine Rated","Fire-Safe Certified"] },
    { label: "Mounting / Install", items: ["Concealed Flush","Standard Surface","Modular Dry-Fit"] }
  ];
}

function brandLogoHtml(brand, size = "md") {
  const [name, tier, c1] = brand;
  const domain = BRAND_DOMAINS[name];
  const imgCls = size === "lg" ? "brand-logo-img brand-logo-img-lg" : size === "sm" ? "brand-logo-img brand-logo-img-sm" : "brand-logo-img";
  const textCls = size === "lg" ? "text-base font-extrabold text-[#0E1014]" : size === "sm" ? "text-xs font-extrabold text-[#0E1014]" : "text-sm font-extrabold text-[#0E1014]";
  const init = name.replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase();
  const fallback = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${c1}"/><text x="32" y="42" text-anchor="middle" fill="#fff" font-family="Georgia,serif" font-weight="700" font-size="25">${init}</text></svg>`);
  const src = domain ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128` : fallback;
  return `<div class="brand-logo-wrap"><img src="${src}" data-fallback="${fallback}" alt="${escapeXml(name)}" class="${imgCls}" loading="lazy" onerror="if(this.src!==this.dataset.fallback)this.src=this.dataset.fallback;"><div class="leading-tight min-w-0"><div class="${textCls} truncate">${escapeXml(name)}</div><div class="text-[9px] font-bold uppercase tracking-wider truncate" style="color:${c1}">${escapeXml(tier)}</div></div></div>`;
}

function escapeXml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function tierClass(t) { return t==='Premium'?'tier-premium':t==='Semi-Premium'?'tier-semi-premium':t==='Decent'?'tier-decent':'tier-value'; }
function isDark(hex) { const c=hex.replace('#',''); return c.length===6 && (parseInt(c.substr(0,2),16)*299+parseInt(c.substr(2,2),16)*587+parseInt(c.substr(4,2),16)*114)/1000 < 140; }

const state = {
  project: { name: "Villa Solis Residence", type: "villa", scale: "Standard", climate: "Urban", area: 4800 },
  mood: "day", blend: 0.72, compareOriginal: false,
  activeCat: "windows", focusCat: null, focusSub: null,
  tierFilter: "All", search: "", modal: null, selections: {}
};

CATEGORIES.forEach(cat => {
  const b = cat.brands[0], opts = getBrandOptions(cat.id, b);
  state.selections[cat.id] = { brand: b, platform: opts.platforms[0], series: opts.series[0].name, finish: opts.finishes[0], extras: opts.extras.map(e => `${e.label}: ${e.items[0]}`) };
});

// ---------- REAL-TIME AREA-BASED QUANTITY CALCULATOR ----------
function calcQuantities() {
  const a = state.project.area;
  const mult = state.project.scale === 'Flagship' ? 1.25 : state.project.scale === 'Boutique' ? 0.85 : 1.0;
  return {
    windows: `${Math.round(a * 0.22 * mult).toLocaleString()} sq ft`,
    paints: `${Math.max(12, Math.round(a * 3.1 / 130 * mult))} L (2 coats)`,
    lighting: `${Math.max(10, Math.round(a / 65 * mult))} fixtures`,
    meshes: `${Math.round(a * 0.14 * mult).toLocaleString()} sq ft`,
    grills: `${Math.round(a * 0.10 * mult).toLocaleString()} sq ft`,
    tiles: `${Math.round(a * 1.15 * mult).toLocaleString()} sq ft`,
    railings: `${Math.max(20, Math.round(a * 0.032 * mult))} rft`,
    doors: `${Math.max(3, Math.round(a / 480 * mult))} doors`,
    acoustic: `${Math.round(a * 0.18 * mult).toLocaleString()} sq ft`,
    facades: `${Math.round(a * 0.35 * mult).toLocaleString()} sq ft`,
    sanitary: `${Math.max(2, Math.round(a / 900 * mult))} bath sets`,
    plumbing: `${Math.max(4, Math.round(a / 450 * mult))} stack pts`,
    cables: `${Math.max(8, Math.round(a / 220 * mult))} coils (90m)`,
    plaster: `${Math.round(a * 2.8 * mult).toLocaleString()} sq ft`
  };
}

function renderAreaAnalyzer() {
  const q = calcQuantities();
  const cards = [
    ["Glazing", q.windows, "windows"], ["Paint Vol.", q.paints, "paints"], ["Floor/Wall", q.tiles, "tiles"],
    ["Lights", q.lighting, "lighting"], ["Railings", q.railings, "railings"], ["Doors", q.doors, "doors"], ["Wire Coils", q.cables, "cables"]
  ];
  document.getElementById('areaAnalyzer').innerHTML = cards.map(([lbl, val, cid]) =>
    `<button type="button" data-az="${cid}" class="text-left bg-white hover:bg-amber-50 border border-stone-200 rounded-xl p-2.5 transition">
      <div class="text-[9px] font-bold uppercase tracking-wider text-stone-400">${lbl}</div>
      <div class="text-xs sm:text-sm font-extrabold text-[#0E1014] mt-0.5">${val}</div>
    </button>`
  ).join('');
  document.querySelectorAll('[data-az]').forEach(btn => btn.addEventListener('click', () => focusCategory(btn.dataset.az, true)));
}

// ---------- AUTO-FOCUS CAMERA ZOOM TO ANY CATEGORY ----------
function focusCategory(catId, scrollToRender = false) {
  state.activeCat = catId;
  state.focusCat = catId;
  const z = ZONE_CAMERA[catId];
  state.focusSub = z && z.subs.length ? z.subs[0].k : null;
  renderCatTabs();
  renderBrandsGrid();
  renderVisualStage();
  if (scrollToRender) document.getElementById('studio').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderTopLogos() {
  const grid = document.getElementById('topLogosGrid');
  grid.innerHTML = CATEGORIES.map(cat => {
    const topBrands = cat.top2.map(tn => cat.brands.find(b => b[0] === tn) || cat.brands[0]);
    return `<div class="bg-white rounded-2xl border border-stone-200 p-3 shadow-sm">
      <div class="text-[10px] font-bold tracking-[0.14em] text-amber-800 uppercase mb-2 flex items-center justify-between"><span>${cat.name}</span><span class="text-stone-400">16</span></div>
      <div class="space-y-1.5">${topBrands.map(b => `<button type="button" data-open-cat="${cat.id}" data-open-brand="${escapeXml(b[0])}" class="w-full text-left flex items-center justify-between px-2.5 py-2 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200/70">${brandLogoHtml(b,'sm')}<span class="text-stone-400 text-xs">›</span></button>`).join('')}</div>
    </div>`;
  }).join('');
  grid.querySelectorAll('[data-open-brand]').forEach(btn => btn.addEventListener('click', () => {
    focusCategory(btn.dataset.openCat, false);
    const cat = CATEGORIES.find(c => c.id === btn.dataset.openCat);
    const br = cat.brands.find(x => x[0] === btn.dataset.openBrand);
    if (br) openBrandModal(cat, br);
  }));
}

function renderTypologyPills() {
  const el = document.getElementById('typologyPills');
  el.innerHTML = Object.entries(TYPOLOGIES).map(([k, v]) => `<button type="button" data-typo="${k}" class="px-3 py-1.5 rounded-full text-[11px] font-bold border ${state.project.type===k?'bg-[#0E1014] text-[#E6CF9E] border-[#0E1014]':'bg-white text-stone-600 border-stone-200'}">${v.short}</button>`).join('');
  el.querySelectorAll('[data-typo]').forEach(btn => btn.addEventListener('click', () => { document.getElementById('inpType').value = btn.dataset.typo; syncProjectFromForm(); }));
}

function syncProjectFromForm() {
  state.project = {
    name: (document.getElementById('inpName').value || 'Project').trim(),
    type: document.getElementById('inpType').value,
    scale: document.getElementById('inpScale').value,
    climate: document.getElementById('inpClimate').value,
    area: Math.max(200, parseInt(document.getElementById('inpArea').value, 10) || 2400)
  };
  renderTypologyPills();
  renderAreaAnalyzer();
  renderVisualStage();
  renderSchedule();
  updateContactLinks();
}

function renderVisualStage() {
  const t = TYPOLOGIES[state.project.type];
  document.getElementById('renderTitle').textContent = `${state.project.name} — ${t.label} (${state.project.area.toLocaleString()} sq ft)`;
  document.getElementById('renderBaseImg').src = RENDERS[state.project.type];

  // Smooth CSS camera zoom to the active category zone!
  const rig = document.getElementById('cameraRig');
  const status = document.getElementById('focusStatus');
  const subBar = document.getElementById('subZoneButtons');
  if (state.focusCat && ZONE_CAMERA[state.focusCat]) {
    const z = ZONE_CAMERA[state.focusCat];
    rig.style.transformOrigin = `${z.x}% ${z.y}%`;
    rig.style.transform = `scale(${z.s})`;
    const cat = CATEGORIES.find(c => c.id === state.focusCat);
    const sel = state.selections[state.focusCat];
    status.innerHTML = `<span class="w-3 h-3 rounded-full border border-black/20" style="background:${sel.finish.hex}"></span><span>Zoomed: <strong>${cat.name}</strong> · ${sel.brand[0]} (${sel.finish.name})</span>`;
    subBar.innerHTML = z.subs.map(sb => `<button type="button" data-sub="${sb.k}" class="px-2.5 py-1 rounded-full text-[10px] font-bold border ${state.focusSub===sb.k?'bg-[#0E1014] text-[#E6CF9E] border-[#0E1014]':'bg-stone-50 text-stone-600 border-stone-200'}">${sb.label}</button>`).join('');
    subBar.querySelectorAll('[data-sub]').forEach(btn => btn.addEventListener('click', () => {
      state.focusSub = btn.dataset.sub;
      // Floor vs Wall tile auto-shift!
      if (state.focusSub === 'floor') { rig.style.transformOrigin = '45% 84%'; rig.style.transform = 'scale(1.65)'; }
      else if (state.focusSub === 'walltile') { rig.style.transformOrigin = '22% 45%'; rig.style.transform = 'scale(1.65)'; }
      else if (state.focusSub === 'ceiling') { rig.style.transformOrigin = '50% 16%'; rig.style.transform = 'scale(1.65)'; }
      else if (state.focusSub === 'walls') { rig.style.transformOrigin = '70% 42%'; rig.style.transform = 'scale(1.55)'; }
      renderSubZoneActive();
    }));
  } else {
    rig.style.transformOrigin = '50% 50%';
    rig.style.transform = 'scale(1)';
    status.innerHTML = `<span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span><span>Full View · Click any category below to zoom straight into that zone</span>`;
    subBar.innerHTML = '';
  }

  // Mood
  const img = document.getElementById('renderBaseImg');
  const atm = document.getElementById('renderAtmosphere');
  if (state.mood === 'day') { img.style.filter = 'brightness(1.02) contrast(1.03)'; atm.style.background = 'none'; }
  else if (state.mood === 'golden') { img.style.filter = 'brightness(0.97) contrast(1.06) saturate(1.14)'; atm.style.background = 'linear-gradient(125deg,rgba(245,158,11,.22),rgba(217,119,6,.08) 60%,rgba(30,41,59,.16))'; }
  else { img.style.filter = 'brightness(0.62) contrast(1.18)'; atm.style.background = 'linear-gradient(180deg,rgba(15,23,42,.52),rgba(15,23,42,.18) 60%,rgba(15,23,42,.42))'; }

  // Dynamic live overlays
  const svg = document.getElementById('renderOverlaySvg');
  if (state.compareOriginal) { svg.style.opacity = '0'; }
  else {
    svg.style.opacity = '1';
    const b = state.blend;
    const m = t.masks;
    const sW = state.selections.windows.finish, sP = state.selections.paints.finish, sF = state.selections.facades.finish;
    const sFl = state.selections.tiles.finish, sD = state.selections.doors.finish, sL = state.selections.lighting.finish;
    const sR = state.selections.railings.finish, sG = state.selections.grills.finish, sA = state.selections.acoustic.finish, sS = state.selections.sanitary.finish;
    const lightColor = sL.code.includes('K') ? sL.hex : '#FFE2B8';

    let layers = '';
    if (m.walls) {
      layers += `<path d="${m.walls}" fill="${sP.hex}" fill-opacity="${(0.58*b).toFixed(2)}" style="mix-blend-mode:multiply"/>`;
      layers += `<path d="${m.walls}" fill="${sP.hex}" fill-opacity="${(0.22*b).toFixed(2)}" style="mix-blend-mode:color"/>`;
    }
    if (m.facade) {
      layers += `<path d="${m.facade}" fill="${sF.hex}" fill-opacity="${(0.54*b).toFixed(2)}" style="mix-blend-mode:multiply"/>`;
    }
    if (m.floor) {
      layers += `<path d="${m.floor}" fill="${sFl.hex}" fill-opacity="${(0.52*b).toFixed(2)}" style="mix-blend-mode:multiply"/>`;
    }
    if (m.door) layers += `<path d="${m.door}" fill="${sD.hex}" fill-opacity="${(0.58*b).toFixed(2)}" style="mix-blend-mode:multiply"/>`;
    if (m.ceiling) layers += `<path d="${m.ceiling}" fill="${sA.hex}" fill-opacity="${(0.46*b).toFixed(2)}" style="mix-blend-mode:multiply"/>`;
    if (m.sanitary) layers += `<path d="${m.sanitary}" fill="${sS.hex}" fill-opacity="${(0.55*b).toFixed(2)}" style="mix-blend-mode:color"/>`;
    if (m.windows) {
      layers += `<path d="${m.windows}" fill="${sW.hex}" fill-opacity="${(0.25*b).toFixed(2)}" stroke="${sW.hex}" stroke-width="8" stroke-opacity="${(0.85*b).toFixed(2)}" style="mix-blend-mode:multiply"/>`;
      layers += `<defs><pattern id="meshPat" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0 L0 0 0 10" fill="none" stroke="${sG.hex}" stroke-width="0.9" stroke-opacity="0.38"/></pattern></defs><path d="${m.windows}" fill="url(#meshPat)" opacity="${(0.45*b).toFixed(2)}"/>`;
    }
    if (m.railing) layers += `<path d="${m.railing}" fill="${sR.hex}" fill-opacity="${(0.38*b).toFixed(2)}" stroke="${sR.hex}" stroke-width="4" stroke-opacity="0.75" style="mix-blend-mode:soft-light"/>`;
    if (m.lights) {
      const op = state.mood==='night'?0.88:state.mood==='golden'?0.65:0.45;
      layers += `<defs><radialGradient id="lglow"><stop offset="0%" stop-color="${lightColor}" stop-opacity="1"/><stop offset="100%" stop-color="${lightColor}" stop-opacity="0"/></radialGradient></defs>`;
      m.lights.forEach(([cx,cy]) => { layers += `<circle cx="${cx}" cy="${cy}" r="115" fill="url(#lglow)" opacity="${op}" style="mix-blend-mode:screen"/>`; });
    }
    svg.innerHTML = layers;
  }
  renderAppliedStrip();
}

function renderSubZoneActive() {
  document.querySelectorAll('[data-sub]').forEach(btn => {
    btn.className = btn.dataset.sub === state.focusSub
      ? 'px-2.5 py-1 rounded-full text-[10px] font-bold border bg-[#0E1014] text-[#E6CF9E] border-[#0E1014]'
      : 'px-2.5 py-1 rounded-full text-[10px] font-bold border bg-stone-50 text-stone-600 border-stone-200';
  });
}

function renderAppliedStrip() {
  const strip = document.getElementById('appliedStrip');
  strip.innerHTML = CATEGORIES.map(cat => {
    const s = state.selections[cat.id];
    const active = state.focusCat === cat.id;
    return `<button type="button" data-strip="${cat.id}" class="flex items-center gap-2 rounded-xl px-2 py-2 border transition text-left min-w-0 ${active?'bg-[#0E1014] text-[#E6CF9E] border-[#0E1014] shadow-md':'bg-white text-stone-800 border-stone-200 hover:border-amber-500'}">
      <span class="w-5 h-5 rounded-md border border-black/20 shrink-0 tex-${s.finish.tex}" style="background:${s.finish.hex}"></span>
      <div class="leading-tight min-w-0">
        <div class="text-[9px] font-bold uppercase tracking-wider truncate ${active?'text-amber-300':'text-stone-400'}">${cat.short}</div>
        <div class="text-[10px] font-bold truncate">${s.brand[0]}</div>
      </div>
    </button>`;
  }).join('');
  strip.querySelectorAll('[data-strip]').forEach(btn => btn.addEventListener('click', () => focusCategory(btn.dataset.strip, true)));
}

function renderCatTabs() {
  const tabs = document.getElementById('catTabs');
  tabs.innerHTML = CATEGORIES.map(cat => {
    const active = state.activeCat === cat.id;
    return `<button type="button" data-cat="${cat.id}" class="px-2.5 py-2 rounded-xl text-left border flex items-center gap-2 min-w-0 ${active?'bg-[#0E1014] text-[#E6CF9E] border-[#0E1014] shadow-md':'bg-white text-stone-700 border-stone-200 hover:border-amber-400'}">
      <span class="w-3 h-3 rounded-full shrink-0 border border-black/20" style="background:${state.selections[cat.id].finish.hex}"></span>
      <div class="leading-tight min-w-0"><div class="text-[11px] font-bold truncate">${cat.name}</div><div class="text-[9px] ${active?'text-stone-300':'text-stone-400'}">16 brands</div></div>
    </button>`;
  }).join('');
  tabs.querySelectorAll('[data-cat]').forEach(btn => btn.addEventListener('click', () => focusCategory(btn.dataset.cat, true)));
}

function renderTierFilters() {
  const el = document.getElementById('tierFilters');
  el.innerHTML = ["All","Premium","Semi-Premium","Decent","Value"].map(t => `<button type="button" data-tier="${t}" class="px-3 py-1.5 rounded-full text-[11px] font-bold border ${state.tierFilter===t?'bg-amber-600 text-white border-amber-600':'bg-stone-50 text-stone-600 border-stone-200'}">${t==='All'?'All 16 Brands':t+' (4)'}</button>`).join('');
  el.querySelectorAll('[data-tier]').forEach(btn => btn.addEventListener('click', () => { state.tierFilter = btn.dataset.tier; renderTierFilters(); renderBrandsGrid(); }));
}

function renderBrandsGrid() {
  const cat = CATEGORIES.find(c => c.id === state.activeCat);
  const q = state.search.trim().toLowerCase();
  const list = cat.brands.filter(b => (state.tierFilter==='All'||b[1]===state.tierFilter) && (!q||b[0].toLowerCase().includes(q)||b[6].toLowerCase().includes(q)));
  document.getElementById('activeCatMeta').textContent = `${cat.name} · ${list.length} / 16 brands`;
  const selName = state.selections[cat.id].brand[0];
  document.getElementById('brandsGrid').innerHTML = list.map(b => {
    const active = b[0] === selName;
    const opts = getBrandOptions(cat.id, b);
    return `<div class="bg-white rounded-2xl p-4 border ${active?'border-amber-600 ring-2 ring-amber-500/20 shadow-lg':'border-stone-200 shadow-sm'} flex flex-col justify-between gap-3">
      <div>
        <div class="flex items-start justify-between gap-2">${brandLogoHtml(b,'md')}${active?'<span class="text-[9px] font-extrabold bg-emerald-600 text-white px-2 py-0.5 rounded-full uppercase">Live</span>':''}</div>
        <div class="mt-2 flex items-center gap-1.5 flex-wrap"><span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${tierClass(b[1])}">${b[1]}</span><span class="text-[10px] font-semibold text-stone-400 uppercase">${b[5]}</span></div>
        <p class="mt-2 text-xs text-stone-600 leading-relaxed line-clamp-3">${b[6]}</p>
        <div class="mt-3 flex items-center gap-1 flex-wrap">${opts.finishes.slice(0,5).map(f=>`<span class="w-5 h-5 rounded-md border border-black/15 tex-${f.tex}" style="background:${f.hex}"></span>`).join('')}<span class="text-[10px] text-stone-400 ml-1">${opts.series.length} series · ${opts.finishes.length} plates</span></div>
      </div>
      <button type="button" data-open-modal="${escapeXml(b[0])}" class="w-full py-2.5 rounded-xl text-xs font-bold ${active?'gold-btn':'bg-[#0E1014] text-white'}">${active?'Customize Series & Colour':'Open Series & Apply'}</button>
    </div>`;
  }).join('');
  document.querySelectorAll('[data-open-modal]').forEach(btn => btn.addEventListener('click', () => {
    const br = cat.brands.find(x => x[0] === btn.dataset.openModal);
    if (br) openBrandModal(cat, br);
  }));
}

function openBrandModal(cat, brand) {
  const opts = getBrandOptions(cat.id, brand);
  const cur = state.selections[cat.id];
  const same = cur.brand[0] === brand[0];
  state.modal = { cat, brand, opts, platform: same?cur.platform:opts.platforms[0], series: same?cur.series:opts.series[0].name, finish: same?cur.finish:opts.finishes[0], extras: same?[...cur.extras]:opts.extras.map(e=>`${e.label}: ${e.items[0]}`) };
  renderModal();
  document.getElementById('brandModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeModal() { document.getElementById('brandModal').classList.add('hidden'); document.body.style.overflow = ''; state.modal = null; }

function renderModal() {
  const m = state.modal; if (!m) return;
  const [name, tier,,, , origin, tech] = m.brand;
  document.getElementById('modalHeader').innerHTML = `<div class="flex items-center gap-3 min-w-0">${brandLogoHtml(m.brand,'lg')}<span class="hidden sm:inline-block text-[10px] font-bold px-2.5 py-1 rounded-full ${tierClass(tier)}">${m.cat.name} · ${origin}</span></div><button type="button" id="closeModalBtn" class="w-9 h-9 rounded-full bg-stone-100 font-bold text-stone-700">✕</button>`;
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);

  document.getElementById('modalBody').innerHTML = `
    <div class="rounded-2xl bg-white p-4 border border-stone-200"><div class="text-[10px] font-bold uppercase tracking-wider text-stone-400">Engineering & Technical Specification</div><p class="mt-1 text-xs sm:text-sm text-stone-700">${tech}</p></div>
    <div><div class="text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-2">Platform / Grading</div><div class="flex flex-wrap gap-2">${m.opts.platforms.map(p=>`<button type="button" data-m-plat="${escapeXml(p)}" class="px-4 py-2 rounded-full text-xs font-bold border ${m.platform===p?'bg-[#0E1014] text-[#E6CF9E] border-[#0E1014]':'bg-white text-stone-600 border-stone-200'}">${p}</button>`).join('')}</div></div>
    <div><div class="text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-2">Series & Systems (${m.opts.series.length})</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${m.opts.series.map(s=>`<button type="button" data-m-series="${escapeXml(s.name)}" class="text-left p-3 rounded-xl border ${m.series===s.name?'bg-amber-50 border-amber-600 ring-1 ring-amber-500/30':'bg-white border-stone-200'}"><div class="text-xs font-bold text-[#0E1014]">${s.name}</div><div class="text-[11px] text-stone-500 mt-0.5">${s.spec}</div></button>`).join('')}</div></div>
    <div><div class="text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-2">Brand-Specific Colour & Texture Plates (${m.opts.finishes.length})</div><div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">${m.opts.finishes.map((f,i)=>`<button type="button" data-m-fin="${i}" class="text-left rounded-xl overflow-hidden border ${m.finish.name===f.name?'border-amber-600 ring-2 ring-amber-500/40 shadow-md':'border-stone-200'} bg-white"><div class="h-16 w-full tex-${f.tex} border-b border-black/10" style="background:${f.hex}"></div><div class="p-2 leading-tight"><div class="text-[11px] font-bold text-[#0E1014] truncate">${f.name}</div><div class="text-[10px] text-amber-800 font-semibold">${f.code}</div></div></button>`).join('')}</div></div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${m.opts.extras.map((ex,idx)=>`<div><div class="text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-1.5">${ex.label}</div><select data-m-extra="${idx}" class="w-full px-3 py-2.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold">${ex.items.map(it=>`<option value="${escapeXml(ex.label+': '+it)}" ${m.extras[idx]===(ex.label+': '+it)?'selected':''}>${it}</option>`).join('')}</select></div>`).join('')}</div>`;

  document.getElementById('modalFooter').innerHTML = `<div class="flex items-center gap-2 min-w-0"><span class="w-7 h-7 rounded-lg border border-black/15 shrink-0 tex-${m.finish.tex}" style="background:${m.finish.hex}"></span><div class="leading-tight min-w-0"><div class="text-xs font-bold text-[#0E1014] truncate">${name} · ${m.finish.name}</div><div class="text-[10px] text-stone-500 truncate">${m.series}</div></div></div><button type="button" id="applyToRenderBtn" class="gold-btn px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold">Apply & Zoom Render →</button>`;

  document.querySelectorAll('[data-m-plat]').forEach(b=>b.addEventListener('click',()=>{ m.platform=b.dataset.mPlat; renderModal(); }));
  document.querySelectorAll('[data-m-series]').forEach(b=>b.addEventListener('click',()=>{ m.series=b.dataset.mSeries; renderModal(); }));
  document.querySelectorAll('[data-m-fin]').forEach(b=>b.addEventListener('click',()=>{ m.finish=m.opts.finishes[Number(b.dataset.mFin)]; renderModal(); }));
  document.querySelectorAll('[data-m-extra]').forEach(s=>s.addEventListener('change',()=>{ m.extras[Number(s.dataset.mExtra)]=s.value; }));
  document.getElementById('applyToRenderBtn').addEventListener('click', () => {
    state.selections[m.cat.id] = { brand: m.brand, platform: m.platform, series: m.series, finish: m.finish, extras: [...m.extras] };
    state.compareOriginal = false;
    state.focusCat = m.cat.id;
    closeModal();
    renderCatTabs();
    renderBrandsGrid();
    renderVisualStage();
    renderSchedule();
    updateContactLinks();
    document.getElementById('studio').scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Applied ${m.brand[0]} · ${m.finish.name} (${m.finish.code})`);
  });
}

function renderSchedule() {
  const qty = calcQuantities();
  document.getElementById('scheduleBody').innerHTML = CATEGORIES.map(cat => {
    const s = state.selections[cat.id];
    return `<tr class="hover:bg-amber-50/40"><td class="py-3 pr-2 font-bold text-[#0E1014] whitespace-nowrap">${cat.name}</td><td class="py-3 px-2">${brandLogoHtml(s.brand,'sm')}</td><td class="py-3 px-2"><span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${tierClass(s.brand[1])}">${s.brand[1]}</span></td><td class="py-3 px-2 text-xs text-stone-600">${s.series}</td><td class="py-3 px-2"><div class="flex items-center gap-1.5"><span class="w-4 h-4 rounded border border-black/15 shrink-0 tex-${s.finish.tex}" style="background:${s.finish.hex}"></span><span class="text-xs font-medium">${s.finish.name} (${s.finish.code})</span></div></td><td class="py-3 px-2 text-xs font-bold text-amber-900 whitespace-nowrap">${qty[cat.id]||'—'}</td><td class="py-3 pl-2 text-right"><button type="button" data-sched-edit="${cat.id}" class="text-xs font-bold text-amber-800 hover:underline">Edit</button></td></tr>`;
  }).join('');
  document.querySelectorAll('[data-sched-edit]').forEach(btn => btn.addEventListener('click', () => {
    const cat = CATEGORIES.find(c => c.id === btn.dataset.schedEdit);
    openBrandModal(cat, state.selections[cat.id].brand);
  }));
}

function buildBriefText() {
  const q = calcQuantities();
  let txt = `AURAYU Architectural Specification Brief\nProject: ${state.project.name} (${TYPOLOGIES[state.project.type].label})\nScale: ${state.project.scale} | Setting: ${state.project.climate} | Area: ${state.project.area.toLocaleString()} sq ft\n\n`;
  CATEGORIES.forEach(cat => {
    const s = state.selections[cat.id];
    txt += `• ${cat.name}: ${s.brand[0]} [${s.brand[1]}] — ${s.series}, ${s.finish.name} (${s.finish.code}) | Est: ${q[cat.id]}\n`;
  });
  return txt;
}
function updateContactLinks() {
  const enc = encodeURIComponent(buildBriefText());
  ['headerWaBtn','dispatchWaBtn','footerWaBtn'].forEach(id => { const el = document.getElementById(id); if (el) el.href = `https://wa.me/919014535742?text=${enc}`; });
  const sms = document.getElementById('footerSmsBtn'); if (sms) sms.href = `sms:+919014535742?body=${enc}`;
}
function showToast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.classList.remove('hidden');
  clearTimeout(window._tt); window._tt = setTimeout(() => t.classList.add('hidden'), 2600);
}
function copyText(txt, okMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => showToast(okMsg)).catch(() => fallbackCopy(txt, okMsg));
  else fallbackCopy(txt, okMsg);
}
function fallbackCopy(txt, okMsg) {
  const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); showToast(okMsg); } catch(e) {}
  document.body.removeChild(ta);
}

// EVENTS
document.getElementById('generateRenderBtn').addEventListener('click', () => { syncProjectFromForm(); document.getElementById('studio').scrollIntoView({ behavior:'smooth' }); });
['inpName','inpType','inpScale','inpClimate','inpArea'].forEach(id => document.getElementById(id).addEventListener('input', syncProjectFromForm));
document.getElementById('resetZoomBtn').addEventListener('click', () => { state.focusCat = null; state.focusSub = null; renderVisualStage(); });
document.getElementById('blendSlider').addEventListener('input', e => { state.blend = Number(e.target.value)/100; document.getElementById('blendVal').textContent = e.target.value+'%'; renderVisualStage(); });
document.querySelectorAll('.mood-btn').forEach(btn => btn.addEventListener('click', () => {
  state.mood = btn.dataset.mood;
  document.querySelectorAll('.mood-btn').forEach(b => b.className = b===btn?'mood-btn px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0E1014] text-white':'mood-btn px-2.5 py-1 rounded-full text-[11px] font-bold text-stone-600');
  renderVisualStage();
}));
document.getElementById('toggleOverlayBtn').addEventListener('click', e => { state.compareOriginal = !state.compareOriginal; e.target.textContent = state.compareOriginal?'Show Selected Specs':'Compare Original'; renderVisualStage(); });
document.getElementById('fullscreenBtn').addEventListener('click', () => { document.getElementById('renderStage').classList.add('stage-fullscreen'); document.getElementById('exitFsBtn').classList.remove('hidden'); });
document.getElementById('exitFsBtn').addEventListener('click', () => { document.getElementById('renderStage').classList.remove('stage-fullscreen'); document.getElementById('exitFsBtn').classList.add('hidden'); });
document.getElementById('brandSearch').addEventListener('input', e => { state.search = e.target.value; renderBrandsGrid(); });
document.getElementById('brandModal').addEventListener('click', e => { if (e.target.id==='brandModal') closeModal(); });
document.getElementById('copySpecBtn').addEventListener('click', () => copyText(buildBriefText(), 'Full 14-category sheet copied'));
document.getElementById('copyPhoneBtn').addEventListener('click', () => copyText('+919014535742', 'Copied +91 90145 35742'));

// INIT
renderTopLogos();
renderTypologyPills();
renderAreaAnalyzer();
renderCatTabs();
renderTierFilters();
renderBrandsGrid();
renderVisualStage();
renderSchedule();
updateContactLinks();


// === FULL-STACK BACKEND API INTEGRATION ===
async function syncAnalyzerFromBackend() {
  try {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        area_sqft: state.project.area,
        project_type: state.project.type,
        scale: state.project.scale
      })
    });
    if (!res.ok) return;
    const data = await res.json();
    const badge = document.getElementById('backendStatusBadge');
    if (badge) {
      badge.textContent = 'LIVE API · SQLITE CONNECTED';
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold tracking-wider uppercase';
    }
    if (data && data.quantities) {
      window._serverQuantities = data.quantities;
    }
  } catch (err) {
    // Graceful fallback if opened offline
  }
}

async function saveInquiryToBackend() {
  const payload = {
    project_name: state.project.name,
    project_type: state.project.type,
    scale: state.project.scale,
    climate: state.project.climate,
    area_sqft: state.project.area,
    selections: state.selections
  };
  try {
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Save failed');
    const saved = await res.json();
    showToast(`Saved ${saved.ref_id} to database`);
    const refBox = document.getElementById('savedRefBox');
    if (refBox) {
      refBox.classList.remove('hidden');
      refBox.innerHTML = `Saved Reference: <strong>${saved.ref_id}</strong> · <a class="underline font-bold" href="${saved.dispatch.whatsapp_url}" target="_blank" rel="noopener">Open WhatsApp</a> · <a class="underline font-bold" href="${saved.dispatch.sms_url}">Send SMS</a> · <a class="underline font-bold" href="${saved.dispatch.call_url}">Call</a>`;
    }
  } catch (err) {
    showToast('Could not reach backend server');
  }
}

const _origSync = syncProjectFromForm;
syncProjectFromForm = function() {
  _origSync();
  syncAnalyzerFromBackend();
};

const saveBtn = document.getElementById('saveToDbBtn');
if (saveBtn) saveBtn.addEventListener('click', saveInquiryToBackend);
syncAnalyzerFromBackend();
