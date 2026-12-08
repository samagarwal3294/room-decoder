import type { RawDecode } from "./types";

// Sample response used when no API key is configured — lets you build the UI offline.
export const MOCK_DECODE: RawDecode = {
  is_interior: true,
  room_type: "Living room",
  style_tags: ["Modern luxe", "Indo-contemporary"],
  palette: [
    { name: "Warm ivory", hex: "#EFE7DA" },
    { name: "Walnut", hex: "#6B4A33" },
    { name: "Calacatta white", hex: "#F4F2EE" },
    { name: "Brushed gold", hex: "#B8954F" },
    { name: "Greige", hex: "#A79E92" },
  ],
  summary:
    "A warm modern living room built around a marble-look TV wall framed by walnut louvers, with soft cove lighting and a light glossy floor.",
  elements: [
    {
      element: "TV wall (centre panel)", material_id: "uv_marble_sheet",
      material_label: "White marble-look panel with brown veins", finish: "high gloss",
      colour: "white with brown veining", quantity: 60, confidence: 0.6,
      note: "Perfectly repeating veins and no visible joints suggest a sheet, not real marble.",
    },
    {
      element: "TV wall (side louvers)", material_id: "wooden_louvers",
      material_label: "Vertical walnut wood battens", finish: "matte",
      colour: "walnut brown", quantity: 40, confidence: 0.55,
      note: "Shadow gaps between battens; grain looks consistent like veneer.",
    },
    {
      element: "TV unit (floating)", material_id: "laminate_matte",
      material_label: "Floating console in dark wood-look laminate", finish: "matte",
      colour: "dark walnut", quantity: 18, confidence: 0.7,
      note: "Uniform grain across the length points to laminate.",
    },
    {
      element: "Floor", material_id: "vitrified_tiles",
      material_label: "Large beige glossy tiles", finish: "glossy",
      colour: "beige", quantity: 220, confidence: 0.75,
      note: "Visible grout lines at regular 2x4 ft spacing.",
    },
    {
      element: "False ceiling", material_id: "gypsum_ceiling",
      material_label: "Peripheral gypsum ceiling with cove", finish: "painted",
      colour: "white", quantity: 120, confidence: 0.8,
      note: "Stepped drop around the edge with hidden lighting.",
    },
    {
      element: "Cove lighting", material_id: "cove_light",
      material_label: "Warm LED strip in ceiling cove", finish: "—",
      colour: "warm white", quantity: 50, confidence: 0.8,
      note: "Continuous glow along the ceiling step.",
    },
    {
      element: "Gold accent strips", material_id: "gold_inlay",
      material_label: "Thin gold metal strips framing the marble panel", finish: "brushed",
      colour: "gold", quantity: 30, confidence: 0.5,
      note: "Thin reflective lines at panel edges.",
    },
    {
      element: "Side walls", material_id: "emulsion_paint",
      material_label: "Plain painted walls", finish: "matte",
      colour: "warm ivory", quantity: 250, confidence: 0.85,
      note: "Flat, even colour with no texture.",
    },
  ],
};
