#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TRIPS_DIR = path.join(ROOT, "dataEntry", "Trips");

const mapping = JSON.parse(
  fs.readFileSync(path.join(TRIPS_DIR, "mapping.json"), "utf8"),
);

const sections = mapping.entries.map((entry) => {
  const folder = path.join(TRIPS_DIR, entry.folder);
  const trip = JSON.parse(
    fs.readFileSync(path.join(folder, "trip.json"), "utf8"),
  );
  const sources = JSON.parse(
    fs.readFileSync(path.join(folder, "sources.json"), "utf8"),
  );

  const images = sources.images
    .map(
      (source) => `
        <figure>
          <a href="${source.pageUrl}" target="_blank" rel="noreferrer">
            <img src="${entry.folder}/images/${source.fileName}" alt="${source.title}">
          </a>
          <figcaption>
            <a href="${source.pageUrl}" target="_blank" rel="noreferrer">${source.title}</a>
            <br>
            <a href="${source.licenseUrl}" target="_blank" rel="noreferrer">${source.licenseName}</a>
          </figcaption>
        </figure>`,
    )
    .join("");

  return `
    <section id="${entry.folder}">
      <h2>${entry.number}. ${trip.name.en}</h2>
      <p>${entry.action === "overwrite" ? `Overwrite backend ID ${entry.backendId}` : "New trip"}</p>
      <div class="grid">${images}</div>
    </section>`;
});

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Zabargad trip image review</title>
  <style>
    body { margin: 0; padding: 24px; background: #f6f7f8; color: #17212b; font-family: Arial, sans-serif; }
    section { margin: 0 auto 40px; max-width: 1400px; padding: 24px; background: #fff; border-radius: 12px; }
    h2 { margin: 0 0 8px; }
    p { margin: 0 0 16px; color: #52606d; }
    .grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
    figure { margin: 0; }
    img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 8px; background: #ddd; }
    figcaption { padding-top: 8px; font-size: 12px; line-height: 1.4; overflow-wrap: anywhere; }
    a { color: #006993; }
    @media (max-width: 900px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  </style>
</head>
<body>
  <h1>Zabargad trip image review</h1>
  ${sections.join("")}
</body>
</html>`;

fs.writeFileSync(path.join(TRIPS_DIR, "image-review.html"), html, "utf8");
console.log("Created dataEntry/Trips/image-review.html");
