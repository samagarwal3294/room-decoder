// v0 material catalogue — INDICATIVE prices in ₹, installed (material + labour), 2026.
// Metro-ish rates; tier-2 cities often run 10–20% lower. VERIFY with local shops before trusting.
//
// Unit conventions:
//   furniture_finish → ₹ per sqft of FRONT area, all-in (ply carcass + finish + basic hardware)
//   wall / floor / ceiling / countertop / glass → ₹ per sqft of surface
//   lighting & profiles → per rft (running foot) or per piece

export type Unit = "sqft" | "rft" | "piece";
export type Tier = "budget" | "mid" | "premium";
export type Range = [number, number];

export interface Material {
  id: string;
  name: string;
  category:
    | "furniture_finish"
    | "wall"
    | "floor"
    | "ceiling"
    | "countertop"
    | "glass"
    | "lighting"
    | "accent";
  unit: Unit;
  price: Record<Tier, Range>;
  askFor: string; // what to tell your carpenter / shop
  watchOut?: string; // common trap or climate note
  dupeOf?: string; // cheaper material that gives a similar look
}

export const MATERIALS: Material[] = [
  // ---------- Furniture finishes (wardrobes, TV units, kitchens) ----------
  {
    id: "laminate_matte", name: "Matte / suede laminate", category: "furniture_finish", unit: "sqft",
    price: { budget: [1100, 1500], mid: [1500, 2100], premium: [2100, 2800] },
    askFor: "1mm matte or suede laminate on BWR/BWP ply, edge-banded",
    watchOut: "0.8mm laminate is cheaper but chips easily at edges — insist on 1mm.",
  },
  {
    id: "laminate_gloss", name: "High-gloss laminate", category: "furniture_finish", unit: "sqft",
    price: { budget: [1200, 1600], mid: [1600, 2200], premium: [2200, 3000] },
    askFor: "1mm high-gloss laminate with matching edge band",
    watchOut: "Shows fingerprints and scratches; fine for wall units, tiring on kitchen shutters.",
  },
  {
    id: "acrylic", name: "Acrylic shutters", category: "furniture_finish", unit: "sqft",
    price: { budget: [1800, 2300], mid: [2300, 3000], premium: [3000, 4000] },
    askFor: "Acrylic-faced MDF/ply shutters with laser edge banding",
    watchOut: "Mirror-gloss look; scratches can't be sanded out.",
    dupeOf: "laminate_gloss",
  },
  {
    id: "pu_paint", name: "PU / duco paint finish", category: "furniture_finish", unit: "sqft",
    price: { budget: [2200, 2800], mid: [2800, 3800], premium: [3800, 5000] },
    askFor: "PU paint on MDF shutters, specify matte or gloss + exact shade code",
    watchOut: "Quality depends heavily on the painter; ask to see past work.",
    dupeOf: "laminate_matte",
  },
  {
    id: "veneer_natural", name: "Natural wood veneer", category: "furniture_finish", unit: "sqft",
    price: { budget: [2000, 2600], mid: [2600, 3500], premium: [3500, 5000] },
    askFor: "Natural veneer (name the species — teak, walnut, oak) with PU polish",
    watchOut: "Grain varies sheet to sheet — approve the actual sheets before pressing.",
    dupeOf: "laminate_matte",
  },
  {
    id: "membrane_pvc", name: "Membrane / PVC-wrapped shutters", category: "furniture_finish", unit: "sqft",
    price: { budget: [1300, 1700], mid: [1700, 2200], premium: [2200, 2800] },
    askFor: "Membrane (thermofoil) MDF shutters — good for profiled/routed designs",
    watchOut: "Can peel near heat (hob, chimney). Avoid right next to the stove.",
  },
  {
    id: "glass_profile_shutter", name: "Glass shutters in aluminium profile", category: "furniture_finish", unit: "sqft",
    price: { budget: [1600, 2200], mid: [2200, 3000], premium: [3000, 4200] },
    askFor: "Aluminium profile shutters with fluted / tinted / frosted glass insert",
  },
  {
    id: "cane_rattan", name: "Cane / rattan shutters", category: "furniture_finish", unit: "sqft",
    price: { budget: [2000, 2600], mid: [2600, 3400], premium: [3400, 4500] },
    askFor: "Wooden frame with natural or synthetic cane webbing",
    watchOut: "Natural cane can sag/mould in humid climates — synthetic holds up better.",
  },
  {
    id: "solid_wood", name: "Solid wood furniture", category: "furniture_finish", unit: "sqft",
    price: { budget: [3000, 4000], mid: [4000, 6000], premium: [6000, 9000] },
    askFor: "Seasoned solid wood (sheesham/teak/mango) — ask for moisture content",
    watchOut: "Unseasoned wood cracks and warps. Veneer on ply gives the look for far less.",
    dupeOf: "veneer_natural",
  },

  // ---------- Walls ----------
  {
    id: "emulsion_paint", name: "Emulsion paint", category: "wall", unit: "sqft",
    price: { budget: [18, 25], mid: [25, 35], premium: [35, 55] },
    askFor: "Putty + primer + 2 coats premium emulsion (give the shade code)",
  },
  {
    id: "texture_paint", name: "Texture paint", category: "wall", unit: "sqft",
    price: { budget: [45, 70], mid: [70, 110], premium: [110, 180] },
    askFor: "Texture finish — show the applicator a photo of the exact texture",
  },
  {
    id: "limewash_microcement", name: "Limewash / microcement", category: "wall", unit: "sqft",
    price: { budget: [120, 180], mid: [180, 300], premium: [300, 500] },
    askFor: "Limewash or microcement by a specialist applicator",
    watchOut: "Very applicator-dependent; get a sample patch done first.",
    dupeOf: "texture_paint",
  },
  {
    id: "wallpaper", name: "Wallpaper", category: "wall", unit: "sqft",
    price: { budget: [60, 100], mid: [100, 180], premium: [180, 350] },
    askFor: "Vinyl wallpaper (washable) — note the design code and roll width",
    watchOut: "Avoid on walls with seepage; it'll bubble in humid months.",
  },
  {
    id: "wood_panelling", name: "Wood veneer wall panelling", category: "wall", unit: "sqft",
    price: { budget: [450, 650], mid: [650, 950], premium: [950, 1500] },
    askFor: "Veneer-finished ply panels on a frame, with grooves/V-joints as in the photo",
    dupeOf: "laminate_panelling",
  },
  {
    id: "laminate_panelling", name: "Laminate wall panelling", category: "wall", unit: "sqft",
    price: { budget: [250, 380], mid: [380, 550], premium: [550, 800] },
    askFor: "Laminate panels (name the colour/texture) on ply/MDF with grooves as shown",
  },
  {
    id: "fluted_wpc", name: "Fluted WPC / charcoal panels", category: "wall", unit: "sqft",
    price: { budget: [150, 220], mid: [220, 320], premium: [320, 450] },
    askFor: "WPC or charcoal fluted panels — specify flute width and colour",
    watchOut: "Good in humid areas (waterproof). Cheap ones look plasticky up close.",
  },
  {
    id: "wooden_louvers", name: "Solid wood / veneer louvers", category: "wall", unit: "sqft",
    price: { budget: [400, 600], mid: [600, 900], premium: [900, 1400] },
    askFor: "Wooden battens/louvers — give batten width, depth and gap",
    dupeOf: "fluted_wpc",
  },
  {
    id: "uv_marble_sheet", name: "UV / PVC marble sheet", category: "wall", unit: "sqft",
    price: { budget: [110, 160], mid: [160, 230], premium: [230, 320] },
    askFor: "UV-coated PVC marble sheet (8x4) in the vein pattern shown",
    watchOut: "Looks like marble from a distance, not up close. Never right behind a hob — heat warps it.",
  },
  {
    id: "stone_cladding", name: "Natural stone cladding", category: "wall", unit: "sqft",
    price: { budget: [150, 250], mid: [250, 400], premium: [400, 700] },
    askFor: "Natural stone cladding tiles — name the stone and finish",
  },
  {
    id: "brick_cladding", name: "Exposed brick cladding", category: "wall", unit: "sqft",
    price: { budget: [90, 140], mid: [140, 220], premium: [220, 350] },
    askFor: "Brick-slip cladding tiles, with sealer coat",
  },
  {
    id: "wall_tiles", name: "Wall tiles", category: "wall", unit: "sqft",
    price: { budget: [70, 110], mid: [110, 170], premium: [170, 300] },
    askFor: "Wall tiles — size, finish (matte/gloss) and design code",
  },
  {
    id: "mirror_wall", name: "Mirror (clear / tinted)", category: "wall", unit: "sqft",
    price: { budget: [180, 260], mid: [260, 380], premium: [380, 600] },
    askFor: "5mm mirror; bronze/grey tint costs more. Ask for bevelled or polished edges",
  },
  {
    id: "cnc_jaali", name: "CNC jaali (MDF)", category: "wall", unit: "sqft",
    price: { budget: [250, 380], mid: [380, 550], premium: [550, 850] },
    askFor: "CNC-cut MDF jaali with PU or duco paint — share the pattern image",
    watchOut: "MDF hates moisture; use HDHMR in humid rooms or near bathrooms.",
  },
  {
    id: "wall_moulding", name: "Wall moulding / picture-frame trim", category: "wall", unit: "rft",
    price: { budget: [90, 140], mid: [140, 220], premium: [220, 380] },
    askFor: "MDF or PU moulding (give profile width), painted to match the wall",
    watchOut: "Plan the box sizes on paper first — uneven boxes look cheap.",
  },
  {
    id: "slab_backsplash", name: "Slab / quartz backsplash", category: "wall", unit: "sqft",
    price: { budget: [220, 320], mid: [320, 480], premium: [480, 750] },
    askFor: "Large-format slab tile or quartz backsplash, joints minimised",
    dupeOf: "wall_tiles",
  },
  {
    id: "upholstered_panel", name: "Upholstered wall / headboard panel", category: "accent", unit: "sqft",
    price: { budget: [450, 650], mid: [650, 950], premium: [950, 1500] },
    askFor: "Foam + fabric upholstered panels — pick fabric from swatch book",
  },

  // ---------- Floors ----------
  {
    id: "vitrified_tiles", name: "Vitrified tiles", category: "floor", unit: "sqft",
    price: { budget: [70, 110], mid: [110, 170], premium: [170, 300] },
    askFor: "Vitrified tiles (2x2 or 2x4), matte or glossy, with spacers & epoxy grout",
  },
  {
    id: "large_slab_tiles", name: "Large slab tiles (GVT 4x8)", category: "floor", unit: "sqft",
    price: { budget: [180, 260], mid: [260, 380], premium: [380, 600] },
    askFor: "Large-format slab tiles — need skilled layers and a levelled base",
    dupeOf: "vitrified_tiles",
  },
  {
    id: "indian_marble", name: "Indian marble", category: "floor", unit: "sqft",
    price: { budget: [150, 250], mid: [250, 400], premium: [400, 650] },
    askFor: "Indian marble (Makrana / Ambaji / Katni etc.) incl. diamond polish",
  },
  {
    id: "italian_marble", name: "Italian / imported marble", category: "floor", unit: "sqft",
    price: { budget: [500, 800], mid: [800, 1400], premium: [1400, 2800] },
    askFor: "Imported marble — name the variety; ask for book-matching if shown",
    dupeOf: "large_slab_tiles",
  },
  {
    id: "granite_floor", name: "Granite flooring", category: "floor", unit: "sqft",
    price: { budget: [120, 180], mid: [180, 280], premium: [280, 450] },
    askFor: "Granite — name the variety, polished or leather finish",
  },
  {
    id: "laminate_flooring", name: "Laminate wooden flooring", category: "floor", unit: "sqft",
    price: { budget: [110, 160], mid: [160, 230], premium: [230, 330] },
    askFor: "8mm+ AC4 laminate flooring with underlay and skirting",
    watchOut: "Swells with water. Avoid ground floors with dampness in humid regions.",
  },
  {
    id: "engineered_wood", name: "Engineered wood flooring", category: "floor", unit: "sqft",
    price: { budget: [300, 420], mid: [420, 600], premium: [600, 950] },
    askFor: "Engineered wood with real wood top layer (ask its thickness)",
    dupeOf: "laminate_flooring",
  },
  {
    id: "spc_vinyl", name: "SPC / vinyl flooring", category: "floor", unit: "sqft",
    price: { budget: [90, 130], mid: [130, 190], premium: [190, 280] },
    askFor: "SPC click flooring, 4–6mm, waterproof",
    watchOut: "Waterproof — the safest wood-look option for humid places.",
  },
  {
    id: "kota_stone", name: "Kota / local stone", category: "floor", unit: "sqft",
    price: { budget: [60, 90], mid: [90, 130], premium: [130, 180] },
    askFor: "Kota stone, machine-polished",
  },
  {
    id: "terrazzo", name: "Terrazzo", category: "floor", unit: "sqft",
    price: { budget: [180, 280], mid: [280, 420], premium: [420, 650] },
    askFor: "Terrazzo tiles or in-situ terrazzo — chip size and base colour",
  },

  // ---------- Ceiling ----------
  {
    id: "gypsum_ceiling", name: "Gypsum false ceiling", category: "ceiling", unit: "sqft",
    price: { budget: [80, 110], mid: [110, 150], premium: [150, 220] },
    askFor: "Gypsum board on GI frame, with cove profile if shown",
  },
  {
    id: "pop_ceiling", name: "POP ceiling", category: "ceiling", unit: "sqft",
    price: { budget: [70, 100], mid: [100, 140], premium: [140, 200] },
    askFor: "POP false ceiling with design as shown",
  },
  {
    id: "wooden_ceiling", name: "Wooden ceiling / rafters", category: "ceiling", unit: "sqft",
    price: { budget: [350, 500], mid: [500, 750], premium: [750, 1200] },
    askFor: "Wooden or veneer ceiling battens/rafters over gypsum base",
    dupeOf: "fluted_wpc",
  },
  {
    id: "pvc_ceiling", name: "PVC ceiling panels", category: "ceiling", unit: "sqft",
    price: { budget: [60, 90], mid: [90, 130], premium: [130, 180] },
    askFor: "PVC ceiling panels — good for bathrooms/balconies",
  },

  // ---------- Countertops ----------
  {
    id: "granite_counter", name: "Granite countertop", category: "countertop", unit: "sqft",
    price: { budget: [180, 260], mid: [260, 380], premium: [380, 550] },
    askFor: "20mm granite with edge profile (half-bullnose / chamfer)",
  },
  {
    id: "quartz_counter", name: "Quartz countertop", category: "countertop", unit: "sqft",
    price: { budget: [350, 500], mid: [500, 750], premium: [750, 1100] },
    askFor: "Engineered quartz — brand and design code",
    dupeOf: "granite_counter",
  },
  {
    id: "solid_surface", name: "Solid surface (Corian-type)", category: "countertop", unit: "sqft",
    price: { budget: [500, 700], mid: [700, 1000], premium: [1000, 1500] },
    askFor: "Acrylic solid surface with seamless joints",
  },

  // ---------- Glass / partitions ----------
  {
    id: "fluted_glass", name: "Fluted / reeded glass", category: "glass", unit: "sqft",
    price: { budget: [250, 350], mid: [350, 500], premium: [500, 750] },
    askFor: "Toughened fluted glass in profile frame",
  },
  {
    id: "clear_glass_partition", name: "Clear toughened glass partition", category: "glass", unit: "sqft",
    price: { budget: [200, 300], mid: [300, 450], premium: [450, 650] },
    askFor: "10/12mm toughened glass with patch fittings or channel",
  },
  {
    id: "metal_frame_glass", name: "Black metal-frame glass (Crittall look)", category: "glass", unit: "sqft",
    price: { budget: [600, 850], mid: [850, 1200], premium: [1200, 1800] },
    askFor: "MS or aluminium slim-profile frame with glass, powder-coated black",
    dupeOf: "glass_profile_shutter",
  },

  // ---------- Lighting ----------
  {
    id: "led_profile", name: "LED profile light", category: "lighting", unit: "rft",
    price: { budget: [250, 400], mid: [400, 650], premium: [650, 1000] },
    askFor: "Aluminium LED profile with diffuser; specify colour temp (2700K warm / 4000K neutral)",
  },
  {
    id: "cove_light", name: "Cove / strip lighting", category: "lighting", unit: "rft",
    price: { budget: [120, 180], mid: [180, 280], premium: [280, 450] },
    askFor: "LED strip in cove with driver; warm white for living/bedroom",
  },
  {
    id: "pendant_light", name: "Pendant / statement light", category: "lighting", unit: "piece",
    price: { budget: [1500, 3500], mid: [3500, 9000], premium: [9000, 25000] },
    askFor: "Pendant — screenshot the shape; similar designs exist at every price",
  },
  {
    id: "wall_light", name: "Wall light / sconce", category: "lighting", unit: "piece",
    price: { budget: [1200, 3000], mid: [3000, 7000], premium: [7000, 18000] },
    askFor: "Wall sconce — screenshot the shape; plan the wiring point before panelling",
  },
  {
    id: "downlight", name: "Spot / COB downlight", category: "lighting", unit: "piece",
    price: { budget: [300, 550], mid: [550, 1100], premium: [1100, 2200] },
    askFor: "COB spotlights, anti-glare, warm white",
  },

  // ---------- Accents / hardware ----------
  {
    id: "profile_handle", name: "Profile handles", category: "accent", unit: "rft",
    price: { budget: [150, 250], mid: [250, 450], premium: [450, 800] },
    askFor: "Aluminium G/J profile or knob-free handles — finish (black, champagne, gold)",
  },
  {
    id: "sliding_system", name: "Sliding wardrobe system (per shutter)", category: "accent", unit: "piece",
    price: { budget: [2500, 4500], mid: [4500, 9000], premium: [9000, 18000] },
    askFor: "Soft-close sliding track system (Hettich/Ebco/Hafele class) — count per shutter",
    watchOut: "Cheap tracks jam and derail within a year. This is not the place to save.",
  },
  {
    id: "gold_inlay", name: "Brass / gold metal inlay strip", category: "accent", unit: "rft",
    price: { budget: [120, 200], mid: [200, 350], premium: [350, 600] },
    askFor: "SS gold-PVD or brass inlay strip in grooves",
  },
];

export const MATERIAL_BY_ID: Record<string, Material> = Object.fromEntries(
  MATERIALS.map((m) => [m.id, m]),
);
