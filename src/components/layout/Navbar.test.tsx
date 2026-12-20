import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Navbar } from "./Navbar";

describe("Navbar", () => {
  it("renders a blue navbar with the white logo", () => {
    render(<Navbar />);
    const header = screen.getByRole("banner");
    expect(header.className).toContain("bg-brand-blue");
    const logo = screen.getByRole("img", { name: /bless auto/i });
    expect(logo.getAttribute("src")).toContain("logo-horizontal-dark.png");
  });

  it("renders navigation links and Booking Servis CTA", () => {
    render(<Navbar />);
    expect(screen.getAllByRole("link", { name: /beranda/i })[0]).toHaveAttribute("href", "/");
    expect(screen.getAllByRole("link", { name: /layanan/i })[0]).toHaveAttribute("href", "/layanan");
    expect(screen.getAllByRole("link", { name: /cek gejala/i })[0]).toHaveAttribute("href", "/#gejala");
    expect(screen.getAllByRole("link", { name: /tentang kami/i })[0]).toHaveAttribute("href", "/tentang-kami");
    expect(screen.getAllByRole("link", { name: /kontak/i })[0]).toHaveAttribute("href", "/kontak");
    expect(screen.getAllByRole("link", { name: /booking servis/i })[0]).toHaveAttribute("href", "/#booking");
  });

  it("toggles the mobile drawer with accessible aria-expanded state", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const toggle = screen.getByRole("button", { name: /buka menu navigasi/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /tutup menu navigasi/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /tutup menu navigasi/i }));
    expect(screen.getByRole("button", { name: /buka menu navigasi/i })).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });
});
