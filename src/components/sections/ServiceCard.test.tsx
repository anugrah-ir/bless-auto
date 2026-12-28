import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ServiceCard } from "./ServiceCard";
import { services } from "@/data/services";

describe("ServiceCard", () => {
  it("makes the entire card including the image clickable to the service detail route", () => {
    const racksteer = services.find((s) => s.slug === "racksteer")!;
    render(<ServiceCard service={racksteer} />);

    const expectedHref = `/layanan/${racksteer.slug}`;
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", expectedHref);

    const image = screen.getByRole("img", { name: racksteer.imageAlt });
    const heading = screen.getByRole("heading", { name: racksteer.name });
    const tagline = screen.getByText(racksteer.shortTagline);
    const summary = screen.getByText(racksteer.summary);
    const detailCue = screen.getByText(/detail layanan/i);

    expect(image.closest("a")).toBe(links[0]);
    expect(heading.closest("a")).toBe(links[0]);
    expect(tagline.closest("a")).toBe(links[0]);
    expect(summary.closest("a")).toBe(links[0]);
    expect(detailCue.closest("a")).toBe(links[0]);
  });

  it("renders supporting badge cleanly inside the clickable card", () => {
    const inspection = services.find((s) => !s.isCoreBannerService)!;
    render(<ServiceCard service={inspection} />);

    const link = screen.getByRole("link");
    const badge = screen.getByText(/pendukung/i);

    expect(link).toHaveAttribute("href", `/layanan/${inspection.slug}`);
    expect(badge.closest("a")).toBe(link);
  });
});
