import { describe, it, expect } from "vitest";
import { strings } from "../i18n/strings";
import { projectData } from "../projectData/projectData";
import { projectDataNo } from "../projectData/projectData.no";
import { projectDataTh } from "../projectData/projectData.th";
import { localizeProject } from "../projectData/localizeProject";

// Turns { nav: { home: "Home" } } into ["nav.home"], so we can compare
// which texts each language has.
function keysOf(obj, prefix = "") {
  return Object.entries(obj).flatMap(([key, value]) =>
    typeof value === "object" ? keysOf(value, `${prefix}${key}.`) : [`${prefix}${key}`]
  );
}

describe("site texts (strings.js)", () => {
  const englishKeys = keysOf(strings.en).sort();

  it.each(["no", "th"])("%s has exactly the same texts as English", (lang) => {
    // If this fails, a text was added in one language but forgotten in another
    expect(keysOf(strings[lang]).sort()).toEqual(englishKeys);
  });

  it.each(["en", "no", "th"])("%s has no empty texts", (lang) => {
    for (const key of keysOf(strings[lang])) {
      const value = key.split(".").reduce((o, k) => o[k], strings[lang]);
      expect(value, key).toBeTruthy();
    }
  });
});

describe("project translations", () => {
  const ids = projectData.map((p) => p.id);

  it.each([
    ["Norwegian", projectDataNo],
    ["Thai", projectDataTh],
  ])("%s only translates projects that exist", (_name, translations) => {
    // Catches typos in ids, e.g. "hjerterom" instead of "Hjerterom"
    for (const id of Object.keys(translations)) {
      expect(ids).toContain(id);
    }
  });

  it("swaps in the Norwegian texts but keeps the rest of the project", () => {
    const original = projectData.find((p) => p.id === "Hjerterom");
    const norwegian = localizeProject(original, "no");

    expect(norwegian.description).toMatch(/bruktbutikk/);
    expect(norwegian.features[0]).toBe("Varekatalog med kategorifiltre");
    // Links, images and tech stack are not translated, so they stay the same
    expect(norwegian.demo).toBe(original.demo);
    expect(norwegian.images).toEqual(original.images);
  });

  it("falls back to English for texts that are not translated", () => {
    const original = projectData.find((p) => p.id === "Hjerterom");
    // Hjerterom's reflection isn't translated yet
    expect(localizeProject(original, "th").reflections).toBe(original.reflections);
  });

  it("leaves English projects unchanged", () => {
    const original = projectData[0];
    expect(localizeProject(original, "en")).toBe(original);
  });

  it("copes with a project that doesn't exist", () => {
    expect(localizeProject(undefined, "no")).toBeUndefined();
  });
});
