import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import KontakPage from "./page";
import { siteConfig } from "@/data/site-config";

describe("KontakPage", () => {
  it("makes the entire address and WhatsApp summary cards clickable", () => {
    render(<KontakPage />);

    const addressHeading = screen.getByRole("heading", {
      name: /alamat lengkap/i,
    });
    const addressCardLink = addressHeading.closest("a");
    expect(addressCardLink).not.toBeNull();
    expect(addressCardLink).toHaveAttribute("href", siteConfig.maps.directUrl);

    const waHeading = screen.getByRole("heading", {
      name: /whatsapp & telepon/i,
    });
    const waCardLink = waHeading.closest("a");
    expect(waCardLink).not.toBeNull();
    expect(waCardLink?.getAttribute("href")).toContain(
      `https://wa.me/${siteConfig.contact.whatsappNumber}`
    );
  });
});
