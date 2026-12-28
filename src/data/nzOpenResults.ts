import fs from "node:fs";
import path from "node:path";

export interface NzOpenResult {
  year: string;
  position: number;
  name: string;
  tied: boolean;
  isNZ: boolean;
  nzPosition: number | null;
}

export interface PilotSummary {
  key: string;
  slug: string;
  name: string;
  isNZ: boolean;
  appearances: NzOpenResult[];
  stats: PilotStats;
  highlights: PilotHighlight[];
}

export interface PilotStats {
  appearances: number;
  wins: number;
  podiums: number;
  topFive: number;
  topTen: number;
  averageFinish: number;
  bestPlace: number;
  bestNzPlace: number;
  averageNzPlace: number;
}

export interface PilotHighlight {
  label: string;
  title: string;
  description: string;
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
      if (row.some((value) => value.length > 0) && !row[0].trimStart().startsWith("#")) {
        rows.push(row);
      }
      row = [];
      field = "";
    } else {
      field += character;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (!row[0].trimStart().startsWith("#")) rows.push(row);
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
  const results = rows.slice(1).map((row) => {
    const record = Object.fromEntries(headers.map((header, index) => [header, row[index] ?? ""]));
    return {
      year: record.year,
      position: Number.parseInt(record.position, 10),
      name: record.name,
      tied: record.tied.toLowerCase() === "true",
      isNZ: record.IsNZ.toLowerCase() === "true",
    };
  }).filter((result) => result.year && result.name && Number.isFinite(result.position));
  const nzResultsByYear = new Map<string, typeof results>();
  for (const result of results) {
    if (!result.isNZ) continue;
    const yearResults = nzResultsByYear.get(result.year) ?? [];
    yearResults.push(result);
    nzResultsByYear.set(result.year, yearResults);
  }

  return results.map((result) => ({
    ...result,
    nzPosition: result.isNZ
      ? 1 + (nzResultsByYear.get(result.year) ?? []).filter(
        (nzResult) => nzResult.position < result.position
      ).length
      : null,
  }));
}

export function loadPilotSummaries(): PilotSummary[] {
  const results = loadNzOpenResults();
  const pilots = new Map<string, Omit<PilotSummary, "stats" | "highlights">>();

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
        isNZ: result.isNZ,
        appearances: [result],
      });
    }
  }

  const summaries = Array.from(pilots.values()).map((pilot) => {
    const appearances = pilot.appearances.sort(
      (first, second) =>
        Number.parseInt(second.year, 10) - Number.parseInt(first.year, 10)
    );
    const totalFinishes = appearances.reduce((sum, appearance) => sum + appearance.position, 0);
    const nzPlaces = appearances.flatMap((appearance) =>
      appearance.nzPosition === null ? [] : [appearance.nzPosition]
    );

    return {
      ...pilot,
      appearances,
      stats: {
        appearances: appearances.length,
        wins: appearances.filter((appearance) => appearance.position === 1).length,
        podiums: appearances.filter((appearance) => appearance.position <= 3).length,
        topFive: appearances.filter((appearance) => appearance.position <= 5).length,
        topTen: appearances.filter((appearance) => appearance.position <= 10).length,
        averageFinish: Number((totalFinishes / appearances.length).toFixed(1)),
        bestPlace: Math.min(...appearances.map((appearance) => appearance.position)),
        bestNzPlace: nzPlaces.length > 0 ? Math.min(...nzPlaces) : 0,
        averageNzPlace: nzPlaces.length > 0
          ? nzPlaces.reduce((sum, place) => sum + place, 0) / nzPlaces.length
          : 0,
      },
    };
  });
  const eventYears = Array.from(new Set(results.map((result) => result.year)))
    .sort((first, second) => Number.parseInt(first, 10) - Number.parseInt(second, 10));
  const mostWins = Math.max(...summaries.map((pilot) => pilot.stats.wins));
  const mostTopTenFinishes = Math.max(...summaries.map((pilot) => pilot.stats.topTen));
  const topTenLeaders = summaries.filter((pilot) => pilot.stats.topTen === mostTopTenFinishes).length;
  const perfectAttendanceCount = summaries.filter((pilot) =>
    eventYears.length > 0 && eventYears.every((year) =>
      pilot.appearances.some((appearance) => appearance.year === year)
    )
  ).length;
  return summaries.map((pilot) => {
    const highlights: PilotHighlight[] = [];
    const isPerfectAttendance = eventYears.length > 0 &&
      eventYears.every((year) => pilot.appearances.some((appearance) => appearance.year === year));

    if (pilot.stats.wins > 1 && pilot.stats.wins === pilot.stats.appearances) {
      highlights.push({
        label: "Unbeaten champion",
        title: `${pilot.stats.wins} wins from ${pilot.stats.appearances} starts`,
        description: "Won every recorded New Zealand Open they entered.",
      });
    } else if (pilot.stats.wins > 1 && pilot.stats.wins === mostWins) {
      highlights.push({
        label: "Winningest pilot",
        title: `${pilot.stats.wins} NZ Open titles`,
        description: "The most event wins in the results archive.",
      });
    } else if (pilot.stats.wins > 1) {
      highlights.push({
        label: "Multi-time champion",
        title: `${pilot.stats.wins} NZ Open titles`,
        description: `Won across ${pilot.stats.appearances} recorded appearances.`,
      });
    }

    if (isPerfectAttendance) {
      highlights.push({
        label: "Perfect attendance",
        title: `All ${eventYears.length} recorded Opens`,
        description: `One of ${perfectAttendanceCount} pilots to race every recorded NZ Open from ${eventYears[0]} to ${eventYears[eventYears.length - 1]}.`,
      });
    }

    if (pilot.stats.podiums >= 3) {
      highlights.push({
        label: "Podium regular",
        title: `${pilot.stats.podiums} career podiums`,
        description: "Finished in the top three at multiple New Zealand Opens.",
      });
    }

    if (pilot.stats.topFive >= 3) {
      highlights.push({
        label: "Top-five form",
        title: `${pilot.stats.topFive} top-five finishes`,
        description: `Across ${pilot.stats.appearances} recorded appearances.`,
      });
    }

    if (pilot.stats.topTen >= 4 && pilot.stats.topTen === mostTopTenFinishes) {
      highlights.push({
        label: topTenLeaders > 1 ? "Joint top-10 record" : "Top-10 record",
        title: `${pilot.stats.topTen} top-ten finishes`,
        description: topTenLeaders > 1
          ? `Joint-most in the archive with ${topTenLeaders - 1} other pilot${topTenLeaders === 2 ? "" : "s"}.`
          : "The most top-ten finishes in the results archive.",
      });
    }

    return { ...pilot, highlights };
  });
}

export function pilotSlugForName(name: string): string {
  return loadPilotSummaries().find(
    (pilot) => pilot.key === pilotKey(name)
  )?.slug ?? pilotSlug(name);
}
