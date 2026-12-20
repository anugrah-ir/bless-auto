import { describe, it, expect } from "vitest";
import { faqItems } from "./faq";

describe("faq data", () => {
  it("provides 7 comprehensive FAQ items with unique ids", () => {
    expect(faqItems).toHaveLength(7);
    const ids = faqItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(7);
  });

  it("covers location, warranty, inspection, duration, booking, and brands", () => {
    const combined = faqItems
      .map((item) => `${item.question} ${item.answer}`)
      .join(" ")
      .toLowerCase();
    expect(combined).toContain("pengecekan");
    expect(combined).toContain("estimasi");
    expect(combined).toContain("garansi");
    expect(combined).toContain("booking");
    expect(combined).toContain("merek");
    expect(combined).toContain("mojosongo");
    expect(combined).toContain("surakarta");
  });

  it("contains no competitor names or false claims", () => {
    const serialized = JSON.stringify(faqItems).toLowerCase();
    expect(serialized).not.toContain("jantrakakikaki");
    expect(serialized).not.toContain("jantra royale");
    expect(serialized).not.toContain("20+ tahun");
  });
});
