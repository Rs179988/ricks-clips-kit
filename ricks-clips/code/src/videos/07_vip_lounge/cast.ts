// CUSTOM STORY CAST — 07_vip_lounge (Xi'an Airport VIP First-Class Lounge Hack, 2013-2014).
// Matte-vinyl / clay-terracotta Dastavez-Noir characters with story-matched wardrobe.
import {registerStoryCast} from "../../engine/chars/charparts";

export const STORY_CAST = {
  zhang: {
    skin: "#d8b08a",
    hair: "#1b1719",
    hairStyle: "parted" as const,
    outfit: "casual" as const,
    primaryColor: "#2a303c",
    secondaryColor: "#e5a93c",
    pantsColor: "#1b2029",
    accentColor: "#e5a93c",
    shoeColor: "#161920",
    glasses: true,
    propAccent: "#e5a93c",
  },
  manager: {
    skin: "#d2a682",
    hair: "#191518",
    hairStyle: "bun" as const,
    outfit: "uniform" as const,
    primaryColor: "#1f3454",
    secondaryColor: "#f3eadb",
    pantsColor: "#16253d",
    accentColor: "#c4322a",
    shoeColor: "#1a171c",
    propAccent: "#c4322a",
  },
  staff: {
    skin: "#c99e7a",
    hair: "#211c1f",
    hairStyle: "short" as const,
    outfit: "uniform" as const,
    primaryColor: "#2c3d54",
    secondaryColor: "#dfe4ec",
    pantsColor: "#1a2433",
    accentColor: "#d9a441",
    shoeColor: "#181a20",
    wide: 1.04,
  },
};

registerStoryCast(STORY_CAST);
