import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  services,
  serviceCategories,
  getServiceBySlug,
  getRelatedServices,
} from "./services";

describe("services data", () => {
  it("contains exactly 9 services: 7 core banner services and 2 complementary", () => {
    expect(services).toHaveLength(9);
    const core = services.filter((s) => s.isCoreBannerService);
    const extra = services.filter((s) => !s.isCoreBannerService);
    expect(core).toHaveLength(7);
    expect(extra).toHaveLength(2);
  });

  it("includes all required slugs with no duplicates", () => {
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(9);
    expect(slugs).toEqual(
      expect.arrayContaining([
        "racksteer",
        "engine-mounting",
        "kaki-kaki",
        "shock-absorber",
        "ball-joint-tie-rod",
        "stabilizer-bushing",
        "bearing-roda",
        "sistem-rem-disc-brake",
        "inspeksi-kaki-kaki",
      ])
    );
  });

  it("fixes the reference banner mismatch between stabilizer-bushing and brakes", () => {
    const stabilizer = getServiceBySlug("stabilizer-bushing");
    const brakes = getServiceBySlug("sistem-rem-disc-brake");
    expect(stabilizer).toBeDefined();
    expect(brakes).toBeDefined();
    expect(stabilizer!.shortTagline.toLowerCase()).not.toContain("pengereman");
    expect(stabilizer!.summary.toLowerCase()).toContain("menikung");
    expect(brakes!.shortTagline.toLowerCase()).toContain("pengereman");
  });

  it("ensures every service has complete detail content and valid category", () => {
    const validCategories = new Set(
      serviceCategories.filter((c) => c.id !== "semua").map((c) => c.id)
    );
    for (const service of services) {
      expect(validCategories.has(service.category)).toBe(true);
      expect(service.symptoms.length).toBeGreaterThanOrEqual(3);
      expect(service.symptoms.length).toBeLessThanOrEqual(5);
      expect(service.workSteps.length).toBeGreaterThanOrEqual(3);
      expect(service.workSteps.length).toBeLessThanOrEqual(4);
      expect(service.benefits.length).toBeGreaterThanOrEqual(3);
      expect(service.estimatedDuration.length).toBeGreaterThan(3);
      expect(service.seoTitle).toContain("Surakarta");
      expect(service.seoDescription.length).toBeGreaterThan(40);
      expect(service.image).toMatch(/^\/images\/services\/.+\.jpg$/);
      expect(service.imageAlt.length).toBeGreaterThan(15);
      const assetPath = path.join(process.cwd(), "public", service.image);
      expect(fs.existsSync(assetPath)).toBe(true);
    }
  });

  it("does not copy competitor claims or names", () => {
    const serialized = JSON.stringify(services).toLowerCase();
    expect(serialized).not.toContain("jantrakakikaki");
    expect(serialized).not.toContain("jantra royale");
    expect(serialized).not.toContain("20+ tahun");
    expect(serialized).not.toContain("puluhan cabang");
  });

  it("returns related services excluding the current slug", () => {
    const related = getRelatedServices("racksteer", 3);
    expect(related).toHaveLength(3);
    expect(related.every((s) => s.slug !== "racksteer")).toBe(true);
  });
});
