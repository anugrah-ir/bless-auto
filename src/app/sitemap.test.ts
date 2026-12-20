import { describe, it, expect } from "vitest";
import sitemap from "./sitemap";
import { services } from "@/data/services";

describe("sitemap", () => {
  it("includes home, core pages, and all 9 service detail routes", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.some((u) => u.endsWith("/") || u === "https://blessauto.id")).toBe(true);
    expect(urls.some((u) => u.endsWith("/layanan"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/tentang-kami"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/kontak"))).toBe(true);

    for (const service of services) {
      expect(urls.some((u) => u.endsWith(`/layanan/${service.slug}`))).toBe(true);
    }

    expect(entries).toHaveLength(4 + services.length);
  });
});
