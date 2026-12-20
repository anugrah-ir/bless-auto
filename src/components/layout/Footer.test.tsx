import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("displays official Surakarta address, tagline, quick links, and core service links", () => {
    render(<Footer />);

    expect(
      screen.getByText(/Kaki-Kaki Sehat, Perjalanan Lebih Aman/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Jl\. Mr\. Sartono, Mojosongo, Kec\. Jebres, Kota Surakarta, Jawa Tengah 57127/i
      )
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /racksteer/i })).toHaveAttribute(
      "href",
      "/layanan/racksteer"
    );
    expect(screen.getByRole("link", { name: /tentang kami/i })).toHaveAttribute(
      "href",
      "/tentang-kami"
    );
    expect(
      screen.getByText(new RegExp(`©\\s*${new Date().getFullYear()}\\s*Bless Auto`))
    ).toBeInTheDocument();
  });
});
