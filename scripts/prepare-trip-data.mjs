#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "dataEntry");
const SOURCE_FILE = path.join(
  DATA_DIR,
  "Zabargad_New_Trips_EN_FR_DE.txt",
);
const TRIPS_DIR = path.join(DATA_DIR, "Trips");

const FOLDER_NAMES = [
  "01-scuba-diving",
  "02-speedboat",
  "03-dolphin-photo",
  "04-dolphin-show",
  "05-water-games",
  "06-panorama-wolf",
  "07-level-1-diving",
  "08-morning-buggy",
  "09-water-activities-combo",
  "10-dolphin-house",
  "11-fantastic-sahara",
  "12-free-quad",
  "13-motocross",
  "14-sunrise-horse",
  "15-sunrise-quad",
  "16-karting",
  "17-caleche-show",
  "18-luxor-overnight",
  "19-nile-cruise",
  "20-marsa-alam-dugong",
  "21-el-gouna",
];

const EXISTING_FOLDER_NAMES = [
  "02-orange-bay-white-island",
  "03-ozirea",
  "04-cheval-show",
  "06-spa-luxury",
  "07-cairo-grand-egyptian-museum",
  "08-aquarium",
  "09-catamaran-el-gouna",
  "10-dolphin-nage",
  "11-eden-island",
  "12-hula-hula",
  "13-parachute",
  "14-paradise-island",
  "15-mini-safari",
  "16-quad-sunset",
];

const OVERWRITE_BACKEND_IDS = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 2, 3];

const DESTINATION_IDS = {
  Hurghada: 1,
  Luxor: 3,
  "Marsa Alam": 4,
  "El Gouna": 6,
};

const TRIP_TYPE_IDS = [7, 14, 17, 17, 16, 5, 7, 4, 16, 14, 4, 4, 4, 5, 4, 5, 5, 6, 6, 14, 5];

function writeJson(file, value) {
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function getSection(block, heading, nextHeading) {
  const start = block.indexOf(heading);
  if (start === -1) return "";

  const contentStart = start + heading.length;
  const end = nextHeading ? block.indexOf(nextHeading, contentStart) : block.length;
  return block.slice(contentStart, end === -1 ? block.length : end).trim();
}

function parseLocalizedText(text) {
  const result = {};
  const matches = [
    ...text.matchAll(/(?:^|\n)(EN|FR|DE):\s*(.+?)(?=\n(?:EN|FR|DE):|$)/gs),
  ];

  for (const match of matches) {
    const language = match[1];
    const value = match[2].trim();
    result[language === "DE" ? "ru" : language.toLowerCase()] = value;
  }

  return result;
}

function parseLocalizedList(text) {
  const items = [];
  const itemMatches = [
    ...text.matchAll(/Item #\d+\s*\n([\s\S]*?)(?=\nItem #\d+|\s*$)/g),
  ];

  for (const match of itemMatches) {
    const item = parseLocalizedText(match[1]);
    if (item.en || item.fr || item.ru) items.push(item);
  }

  if (items.length === 0) {
    const item = parseLocalizedText(text);
    if (item.en || item.fr || item.ru) items.push(item);
  }

  return items;
}

function parsePrice(value) {
  const match = value.match(/€\s*([0-9]+(?:[.,][0-9]+)?)/);
  return match ? Number(match[1].replace(",", ".")) : 0;
}

function parseDestination(destinationLine) {
  const destination = destinationLine
    .replace(/^Destination:\s*/, "")
    .split("|")[0]
    .trim()
    .replace(/\s+\(proposed\)$/i, "")
    .replace(/\s+\(unconfirmed\)$/i, "");

  if (destination.includes("Aswan")) return DESTINATION_IDS.Luxor;
  return DESTINATION_IDS[destination] ?? DESTINATION_IDS.Hurghada;
}

function parseEntry(block, index) {
  const headerMatch = block.match(/^(\d{2})\.\s+(.+)$/m);
  if (!headerMatch) throw new Error("Unable to parse trip header.");

  const sourceName = headerMatch[2].trim();
  const destinationLine = block.match(/^Destination:[^\n]+$/m)?.[0] ?? "";
  const quotedPriceLine = block.match(/^Quoted price:[^\n]+$/m)?.[0] ?? "";
  const childLine =
    quotedPriceLine.match(/\|\s*Child:\s*(.+?)(?=\s*\|\s*Infant:|$)/)?.[1] ??
    "";
  const infantLine =
    quotedPriceLine.match(/\|\s*Infant:\s*(.+?)$/)?.[1] ?? "";
  const bookingBasisLine =
    block.match(/^Booking \/ price basis:[^\n]+$/m)?.[0] ?? "";
  const confirmationLine =
    block.match(/^Internal confirmation note:[^\n]+$/m)?.[0] ?? "";

  const nameText = getSection(
    block,
    "TRIP NAME",
    "TRIP DESCRIPTION (PROPOSED)",
  );
  const descriptionText = getSection(
    block,
    "TRIP DESCRIPTION (PROPOSED)",
    "HIGHLIGHTS (PROPOSED)",
  );
  const highlightsText = getSection(
    block,
    "HIGHLIGHTS (PROPOSED)",
    "INCLUDED SERVICES",
  );
  const includesText = getSection(
    block,
    "INCLUDED SERVICES",
    "EXCLUDED SERVICES",
  );
  const excludesText = getSection(
    block,
    "EXCLUDED SERVICES",
    "WHAT TO BRING",
  );
  const whatToBringText = getSection(
    block,
    "WHAT TO BRING",
    "PRICE & AGE POLICY",
  );
  const pricePolicyText = getSection(
    block,
    "PRICE & AGE POLICY",
    null,
  );

  const action = index < 16 ? "overwrite" : "new";
  const backendId =
    action === "overwrite" ? OVERWRITE_BACKEND_IDS[index] : undefined;

  return {
    destinationId: parseDestination(destinationLine),
    tripTypeId: TRIP_TYPE_IDS[index],
    name: parseLocalizedText(nameText),
    description: parseLocalizedText(descriptionText),
    timeFrom: "",
    durationValue: 0,
    durationType: 0,
    adultPrice: parsePrice(quotedPriceLine),
    childPrice: parsePrice(`€${childLine.match(/[0-9]+/)?.[0] ?? "0"}`),
    highlights: parseLocalizedList(highlightsText),
    includes: parseLocalizedList(includesText),
    excludes: parseLocalizedList(excludesText),
    whatToBring: parseLocalizedList(whatToBringText),
    availabilityDayNo: [],
    ...(backendId ? { backendId } : {}),
    _review: {
      action,
      sourceFile: "Zabargad_New_Trips_EN_FR_DE.txt",
      sourceName,
      destinationLine,
      quotedPriceLine,
      childLine,
      infantLine,
      bookingBasisLine,
      confirmationLine,
      pricePolicyText,
      status: "needs-research",
      missing: [
        "confirmed start time",
        "confirmed duration",
        "confirmed booking days",
        "confirmed inclusions",
        "confirmed exclusions",
        "confirmed age and eligibility rules",
        "confirmed image licensing",
      ],
    },
  };
}

function moveExistingFolders() {
  for (let index = 0; index < EXISTING_FOLDER_NAMES.length; index += 1) {
    const source = path.join(TRIPS_DIR, EXISTING_FOLDER_NAMES[index]);
    const target = path.join(TRIPS_DIR, FOLDER_NAMES[index]);

    if (!fs.existsSync(source)) {
      if (!fs.existsSync(target)) {
        throw new Error(`Missing existing trip folder: ${source}`);
      }
      continue;
    }

    if (fs.existsSync(target)) {
      throw new Error(`Target trip folder already exists: ${target}`);
    }

    fs.renameSync(source, target);
  }
}

function main() {
  const source = fs.readFileSync(SOURCE_FILE, "utf8");
  const blocks = source
    .split(/\r?\n={20,}\r?\n/)
    .filter((block) => /^\d{2}\.\s/m.test(block));

  if (blocks.length !== 21) {
    throw new Error(`Expected 21 trip entries, found ${blocks.length}.`);
  }

  fs.mkdirSync(TRIPS_DIR, { recursive: true });
  moveExistingFolders();

  const mapping = [];

  blocks.forEach((block, index) => {
    const folderName = FOLDER_NAMES[index];
    const folder = path.join(TRIPS_DIR, folderName);
    fs.mkdirSync(folder, { recursive: true });

    const trip = parseEntry(block, index);
    writeJson(path.join(folder, "trip.json"), trip);
    writeJson(path.join(folder, "sources.json"), {
      sourceFile: "Zabargad_New_Trips_EN_FR_DE.txt",
      urls: [],
      images: [],
    });

    const imagesDir = path.join(folder, "images");
    fs.rmSync(imagesDir, { recursive: true, force: true });
    fs.mkdirSync(imagesDir, { recursive: true });

    mapping.push({
      number: index + 1,
      folder: folderName,
      action: trip._review.action,
      backendId: trip.backendId ?? null,
      sourceName: trip._review.sourceName,
    });
  });

  writeJson(path.join(TRIPS_DIR, "mapping.json"), {
    assumption:
      "Draft entries 1-16 overwrite the 16 existing API records; entries 17-21 are new.",
    entries: mapping,
  });

  console.log("Prepared 21 local trip folders.");
}

main();
