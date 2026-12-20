import { describe, it, expect } from "vitest";
import { symptoms } from "./symptoms";
import { services } from "./services";

describe("symptoms data", () => {
  it("defines 6 interactive undercarriage symptoms", () => {
    expect(symptoms).toHaveLength(6);
    const ids = symptoms.map((s) => s.id);
    expect(new Set(ids).size).toBe(6);
  });

  it("maps every symptom only to valid service slugs", () => {
    const validSlugs = new Set(services.map((s) => s.slug));
    for (const symptom of symptoms) {
      expect(symptom.title.length).toBeGreaterThan(5);
      expect(symptom.shortLabel.length).toBeGreaterThan(3);
      expect(symptom.description.length).toBeGreaterThan(20);
      expect(symptom.likelyCauses.length).toBeGreaterThanOrEqual(2);
      expect(symptom.serviceSlugs.length).toBeGreaterThanOrEqual(1);
      for (const slug of symptom.serviceSlugs) {
        expect(validSlugs.has(slug)).toBe(true);
      }
    }
  });
});
