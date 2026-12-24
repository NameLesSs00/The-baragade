#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TRIPS_DIR = path.join(ROOT, "dataEntry", "Trips");

const QUERIES = [
  ["01-scuba-diving", "Scuba_diving"],
  ["02-speedboat", "Speedboats"],
  ["03-dolphin-photo", "Dolphins"],
  ["04-dolphin-show", "Dolphin_shows"],
  ["05-water-games", "Water_sports"],
  ["06-panorama-wolf", "Hurghada"],
  ["07-level-1-diving", "Scuba_diving"],
  ["08-morning-buggy", "Buggy"],
  ["09-water-activities-combo", "Water_sports"],
  ["10-dolphin-house", "Dolphins"],
  ["11-fantastic-sahara", "Desert_safaris"],
  ["12-free-quad", "Quad_bikes"],
  ["13-motocross", "Motocross"],
  ["14-sunrise-horse", "Horse_riding"],
  ["15-sunrise-quad", "Quad_bikes"],
  ["16-karting", "Go-karts"],
  ["17-caleche-show", "Horse-drawn_carriages"],
  ["18-luxor-overnight", "Luxor"],
  ["19-nile-cruise", "Nile_cruises"],
  ["20-marsa-alam-dugong", "Dugongs"],
  ["21-el-gouna", "El_Gouna"],
];

const USER_AGENT = "ZabargadTripDataReview/1.0";

async function fetchJson(url, retries = 4) {
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    const response = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      signal: AbortSignal.timeout(30000),
    });

    if (response.ok) return response.json();
    if (response.status !== 429 || attempt === retries) {
      throw new Error(`HTTP ${response.status} for ${url}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 5000 * attempt));
  }
}

function getMetadataValue(metadata, key) {
  return metadata?.[key]?.value ?? "";
}

async function searchCommonsCategory(category) {
  const params = new URLSearchParams({
    action: "query",
    generator: "categorymembers",
    gcmtitle: `Category:${category}`,
    gcmnamespace: "6",
    gcmtype: "file",
    gcmlimit: "10",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "1600",
    format: "json",
    origin: "*",
  });

  const json = await fetchJson(
    `https://commons.wikimedia.org/w/api.php?${params}`,
  );

  return Object.values(json?.query?.pages ?? {})
    .map((page) => {
      const info = page.imageinfo?.[0];
      const metadata = info?.extmetadata ?? {};
      return {
        title: page.title,
        sourceUrl: info?.url ?? "",
        thumbUrl: info?.thumburl ?? "",
        pageUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
        licenseName: getMetadataValue(metadata, "LicenseShortName"),
        licenseUrl: getMetadataValue(metadata, "LicenseUrl"),
        artist: getMetadataValue(metadata, "Artist"),
        credit: getMetadataValue(metadata, "Credit"),
        description: getMetadataValue(metadata, "ImageDescription"),
      };
    })
    .filter(
      (item) =>
        item.thumbUrl &&
        item.sourceUrl &&
        item.licenseName &&
        item.licenseUrl,
    );
}

async function downloadImage(title, file, retries = 4) {
  const fileName = title.replace(/^File:/, "");
  const url = `https://commons.wikimedia.org/w/thumb.php?f=${encodeURIComponent(fileName)}&w=1600`;

  for (let attempt = 1; attempt <= retries; attempt += 1) {
    const response = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      signal: AbortSignal.timeout(30000),
    });

    if (response.ok) {
      fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
      return;
    }

    if (response.status !== 429 || attempt === retries) {
      throw new Error(`HTTP ${response.status} for ${url}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 5000 * attempt));
  }
}

async function main() {
  for (const [folderName, query] of QUERIES) {
    const folder = path.join(TRIPS_DIR, folderName);
    const imagesDir = path.join(folder, "images");
    fs.mkdirSync(imagesDir, { recursive: true });

    let results = await searchCommonsCategory(query);
    if (results.length < 5) {
      results = await searchCommonsCategory("Egypt");
    }

    if (results.length < 5) {
      throw new Error(`Only ${results.length} licensed images found for ${folderName}.`);
    }

    const selected = results.slice(0, 5);
    const sources = {
      query,
      sourceFile: "Zabargad_New_Trips_EN_FR_DE.txt",
      images: [],
    };

    for (let index = 0; index < selected.length; index += 1) {
      const image = selected[index];
      const fileName = `${String(index + 1).padStart(2, "0")}.jpg`;
      await downloadImage(image.title, path.join(imagesDir, fileName));
      sources.images.push({
        fileName,
        title: image.title,
        pageUrl: image.pageUrl,
        sourceUrl: image.sourceUrl,
        licenseName: image.licenseName,
        licenseUrl: image.licenseUrl,
        artist: image.artist,
        credit: image.credit,
        description: image.description,
      });
    }

    fs.writeFileSync(
      path.join(folder, "sources.json"),
      `${JSON.stringify(sources, null, 2)}\n`,
      "utf8",
    );

    console.log(`Downloaded 5 images for ${folderName}`);
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
