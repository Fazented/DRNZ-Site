import fs from "node:fs";
import path from "node:path";

export interface NzOpenResult {
  year: string;
  position: number;
  name: string;
  tied: boolean;
}

export interface PilotSummary {
  key: string;
  slug: string;
  name: string;
  appearances: NzOpenResult[];
}

function parseCsv(source: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < source.length; index++) {
    const character = source[index];
    if (character === '"') {
      if (quoted && source[index + 1] === '"') {
        field += '"';
        index++;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      row.push(field);
      field = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && source[index + 1] === "\n") index++;
      row.push(field);
      if (row.some((value) => value.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

export function pilotKey(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function pilotSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/_/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function loadNzOpenResults(): NzOpenResult[] {
  const csvPath = path.resolve(process.cwd(), "src/data/nz-open-results.csv");
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  if (rows.length < 2) return [];

  const headers = rows[0];
  return rows.slice(1).map((row) => {
    const record = Object.fromEntries(headers.map((header, index) => [header, row[index] ?? ""]));
    return {
      year: record.year,
      position: Number.parseInt(record.position, 10),
      name: record.name,
      tied: record.tied.toLowerCase() === "true",
    };
  }).filter((result) => result.year && result.name && Number.isFinite(result.position));
}

export function loadPilotSummaries(): PilotSummary[] {
  const results = loadNzOpenResults();
  const pilots = new Map<string, PilotSummary>();

  for (const result of results) {
    const key = pilotKey(result.name);
    const existing = pilots.get(key);
    if (existing) {
      existing.appearances.push(result);
    } else {
      pilots.set(key, {
        key,
        slug: pilotSlug(result.name),
        name: result.name,
        appearances: [result],
      });
    }
  }

  return Array.from(pilots.values()).map((pilot) => ({
    ...pilot,
    appearances: pilot.appearances.sort(
      (first, second) =>
        Number.parseInt(second.year, 10) - Number.parseInt(first.year, 10)
    ),
  }));
}

export function pilotSlugForName(name: string): string {
  return loadPilotSummaries().find(
    (pilot) => pilot.key === pilotKey(name)
  )?.slug ?? pilotSlug(name);
}
