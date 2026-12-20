import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ServiceCatalog } from "./ServiceCatalog";

describe("ServiceCatalog", () => {
  it("shows all 9 services initially and filters by category", async () => {
    const user = userEvent.setup();
    render(<ServiceCatalog />);

    expect(screen.getAllByRole("link", { name: /detail layanan/i })).toHaveLength(9);

    await user.click(screen.getByRole("button", { name: /kemudi & racksteer/i }));
    expect(screen.getByRole("heading", { name: /racksteer/i })).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /engine mounting/i })
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /rem & inspeksi/i }));
    expect(screen.getAllByRole("link", { name: /detail layanan/i })).toHaveLength(2);
    expect(
      screen.getByRole("heading", { name: /sistem rem & bubut disc brake/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /inspeksi & pengecekan kaki-kaki/i })
    ).toBeInTheDocument();
  });
});
