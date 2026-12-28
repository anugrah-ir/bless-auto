import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrandsAndGallery } from "./BrandsAndGallery";
import { galleryItems } from "@/data/content";
import { services } from "@/data/services";

describe("BrandsAndGallery", () => {
  it("makes every gallery card including its image link to a valid service detail page", () => {
    const validSlugs = new Set(services.map((s) => s.slug));
    render(<BrandsAndGallery />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(galleryItems.length);

    for (const item of galleryItems) {
      expect(validSlugs.has(item.serviceSlug)).toBe(true);

      const image = screen.getByRole("img", { name: item.alt });
      const title = screen.getByRole("heading", { name: item.title });
      const cardLink = image.closest("a");

      expect(cardLink).not.toBeNull();
      expect(cardLink).toHaveAttribute("href", `/layanan/${item.serviceSlug}`);
      expect(title.closest("a")).toBe(cardLink);
    }
  });
});
