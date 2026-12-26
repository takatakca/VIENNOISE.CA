import { describe, expect, it } from "vitest";
import { highlightParts } from "@/lib/search";

const marked = (label: string, terms: string[]) =>
  highlightParts(label, terms)
    .filter((p) => p.match)
    .map((p) => p.text);

describe("highlightParts", () => {
  it("marks the searched word after punctuation and repeated spaces", () => {
    const label = "Combo #1 — Poulet + 2 pilons + salade et sauce + frites + Pepsi";
    expect(marked(label, ["pepsi"])).toEqual(["Pepsi"]);
  });

  it("marks accented text, composed or decomposed", () => {
    expect(marked("Pâté, épicé", ["epice"])).toEqual(["épicé"]);
    expect(marked("Pa\u0302te\u0301, frites".normalize("NFD"), ["frites"])).toEqual(["frites"]);
  });

  it("keeps a trailing combining accent inside the marked text", () => {
    expect(marked("Cafe\u0301, lait", ["cafe"])).toEqual(["Cafe\u0301"]);
    expect(marked("a\u0302\u0301!", ["a"])).toEqual(["a\u0302\u0301"]);
  });

  it("keeps adjacent matches and punctuation in separate spans", () => {
    expect(highlightParts("the\u0301 + cafe\u0301", ["the", "cafe"])).toEqual([
      { text: "the\u0301", match: true },
      { text: " + ", match: false },
      { text: "cafe\u0301", match: true },
    ]);
  });

  it("is not shifted by leading punctuation or emoji", () => {
    expect(marked("  « 🍕 Pizza »", ["pizza"])).toEqual(["Pizza"]);
  });

  it("returns the whole label unchanged", () => {
    const label = "  « 🍕 Pizza » — 2x Moyenne";
    expect(
      highlightParts(label, ["moyenne"])
        .map((p) => p.text)
        .join(""),
    ).toBe(label);
  });
});
