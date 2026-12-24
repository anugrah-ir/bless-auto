import { describe, it, expect } from "vitest";
import { siteConfig } from "./site-config";

describe("siteConfig", () => {
  it("contains exact official Bless Auto identity and Surakarta address", () => {
    expect(siteConfig.brandName).toBe("Bless Auto");
    expect(siteConfig.taglinePrimary).toBe(
      "Kaki-Kaki Sehat, Perjalanan Lebih Aman"
    );
    expect(siteConfig.taglineSecondary).toBe("Mobil Sehat, Aktivitas Lancar!");
    expect(siteConfig.address.full).toBe(
      "Jl. Mr. Sartono, Mojosongo, Kec. Jebres, Kota Surakarta, Jawa Tengah 57127"
    );
    expect(siteConfig.address.postalCode).toBe("57127");
    expect(siteConfig.address.country).toBe("ID");
  });

  it("exposes valid contact, operating hours, and Google Maps URLs", () => {
    expect(siteConfig.contact.whatsappNumber).toBe("6285111241168");
    expect(siteConfig.contact.phoneDisplay).toBe("+62 851-1124-1168");
    expect(siteConfig.hours.length).toBeGreaterThanOrEqual(1);
    expect(siteConfig.maps.directUrl).toBe(
      "https://maps.app.goo.gl/SDvREfddvdHbhUWy5"
    );
    expect(siteConfig.maps.embedUrl).toContain("output=embed");
    expect(siteConfig.maps.embedUrl).toContain("Surakarta");
  });

  it("does not contain competitor references or unverified claims", () => {
    const serialized = JSON.stringify(siteConfig).toLowerCase();
    expect(serialized).not.toContain("jantrakakikaki");
    expect(serialized).not.toContain("jantra royale");
    expect(serialized).not.toContain("20+ tahun");
    expect(serialized).not.toContain("puluhan cabang");
  });
});
