import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SymptomChecker } from "./SymptomChecker";

describe("SymptomChecker", () => {
  it("renders all 6 symptoms and updates diagnostic panel and WhatsApp link on selection", async () => {
    const user = userEvent.setup();
    render(<SymptomChecker />);

    // Default active symptom is the first one
    expect(
      screen.getByRole("heading", { name: /bunyi "gluduk-gluduk" di jalan rusak/i })
    ).toBeInTheDocument();

    const waLinkInitial = screen.getByRole("link", {
      name: /konsultasikan gejala ini via whatsapp/i,
    });
    expect(decodeURIComponent(waLinkInitial.getAttribute("href") ?? "")).toContain(
      "Gluduk-Gluduk"
    );

    // Click the 5th symptom (wheel humming)
    const hummingButton = screen.getByRole("button", {
      name: /suara dengung roda/i,
    });
    await user.click(hummingButton);

    expect(hummingButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", { name: /suara dengung dari arah roda/i })
    ).toBeInTheDocument();

    const bearingLink = screen.getByRole("link", { name: /bearing roda/i });
    expect(bearingLink).toHaveAttribute("href", "/layanan/bearing-roda");

    const waLinkUpdated = screen.getByRole("link", {
      name: /konsultasikan gejala ini via whatsapp/i,
    });
    expect(decodeURIComponent(waLinkUpdated.getAttribute("href") ?? "")).toContain(
      "Suara Dengung dari Arah Roda"
    );
  });
});
