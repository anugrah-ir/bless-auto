import { describe, it, expect } from "vitest";
import { generateAutoRepairSchema, generateFaqSchema } from "./schema";
import { faqItems } from "@/data/faq";

describe("schema generators", () => {
  it("generates valid AutoRepair JSON-LD with Surakarta address and Solo Raya areas", () => {
    const schema = generateAutoRepairSchema();
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("AutoRepair");
    expect(schema.name).toContain("Bless Auto");
    expect(schema.address["@type"]).toBe("PostalAddress");
    expect(schema.address.addressLocality).toBe("Kota Surakarta");
    expect(schema.address.addressRegion).toBe("Jawa Tengah");
    expect(schema.address.postalCode).toBe("57127");
    expect(schema.address.addressCountry).toBe("ID");
    expect(schema.areaServed).toEqual(
      expect.arrayContaining([
        "Surakarta",
        "Solo",
        "Karanganyar",
        "Sukoharjo",
        "Boyolali",
        "Sragen",
        "Klaten",
      ])
    );
    expect(schema.openingHoursSpecification.length).toBeGreaterThanOrEqual(1);
    expect(schema.image).toContain("og-image.jpg");
  });

  it("generates valid FAQPage JSON-LD from FAQ items", () => {
    const schema = generateFaqSchema(faqItems);
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("FAQPage");
    expect(schema.mainEntity).toHaveLength(faqItems.length);
    expect(schema.mainEntity[0]["@type"]).toBe("Question");
    expect(schema.mainEntity[0].name).toBe(faqItems[0].question);
    expect(schema.mainEntity[0].acceptedAnswer["@type"]).toBe("Answer");
    expect(schema.mainEntity[0].acceptedAnswer.text).toBe(faqItems[0].answer);
  });
});
