import type { Attribution } from "../basemap/Attribution.js";
import type { BasemapUsage } from "../basemap/BasemapUsage.js";
import { CommercialUse } from "../basemap/CommercialUse.js";
import { defineRasterTileBasemap } from "../basemap/defineRasterTileBasemap.js";
import { OfflineCopy } from "../basemap/OfflineCopy.js";
import type { RasterTileBasemap } from "../basemap/RasterTileBasemap.js";

const attributions: readonly Attribution[] = [{ text: "地理院タイル", url: "https://maps.gsi.go.jp/development/ichiran.html" }];
// Tiles that are basic survey results (基本測量成果), such as the standard and pale maps.
const surveyResultUsage: BasemapUsage = {
  license: "GSI Content Terms of Use (Public Data License 1.0)",
  licenseExpression: "LicenseRef-PDL-1.0",
  termsUrl: "https://www.gsi.go.jp/kikakuchousei/kikakuchousei40182.html",
  commercialUse: CommercialUse.ALLOWED,
  offlineCopy: OfflineCopy.CONDITIONAL,
  conditions:
    "Loading tiles live needs only the credit. Copies of tiles that are basic survey results (基本測量成果), " +
    "such as the standard and pale maps, need approval under the Survey Act (測量法) before they are shipped; " +
    "the tile list tells which tiles are.",
};

// Tiles that are not basic survey results, such as the photo and blank maps.
const otherUsage: BasemapUsage = {
  ...surveyResultUsage,
  offlineCopy: OfflineCopy.ALLOWED,
  conditions: "Credit GSI; a work made by processing the tiles must say so.",
};

function defineGsiBasemap(
  id: string,
  title: string,
  layer: string,
  extension: string,
  minZoom: number,
  maxZoom: number,
  usage: BasemapUsage = surveyResultUsage,
): RasterTileBasemap {
  return defineRasterTileBasemap({
    id: `gsi-${id}`,
    title,
    tileUrlTemplate: `https://cyberjapandata.gsi.go.jp/xyz/${layer}/{z}/{x}/{y}.${extension}`,
    minZoom,
    maxZoom,
    attributions,
    usage,
  });
}

/**
 * Tiles of the Geospatial Information Authority of Japan (地理院タイル), covering Japan and,
 * for the standard, pale and photo maps at low zoom, the world.
 */
export const gsiBasemaps = {
  standard: defineGsiBasemap("standard", "GSI Standard", "std", "png", 2, 18),
  pale: defineGsiBasemap("pale", "GSI Pale", "pale", "png", 2, 18),
  blank: defineGsiBasemap("blank", "GSI Blank", "blank", "png", 5, 14, otherUsage),
  english: defineGsiBasemap("english", "GSI English", "english", "png", 5, 11),
  photo: defineGsiBasemap("photo", "GSI Photo", "seamlessphoto", "jpg", 2, 18, otherUsage),
  relief: defineGsiBasemap("relief", "GSI Relief", "relief", "png", 5, 15),
  hillshade: defineGsiBasemap("hillshade", "GSI Hillshade", "hillshademap", "png", 2, 16),
} as const satisfies Record<string, RasterTileBasemap>;
