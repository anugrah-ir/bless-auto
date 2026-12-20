import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BookingAndLocation } from "./BookingAndLocation";

describe("BookingAndLocation", () => {
  const openSpy = vi.fn();

  beforeEach(() => {
    openSpy.mockReset();
    vi.stubGlobal("open", openSpy);
  });

  it("shows validation errors when submitting empty form", async () => {
    const user = userEvent.setup();
    render(<BookingAndLocation />);

    await user.click(
      screen.getByRole("button", { name: /kirim booking via whatsapp/i })
    );

    expect(screen.getByText(/nama lengkap wajib diisi/i)).toBeInTheDocument();
    expect(screen.getByText(/nomor whatsapp/i, { selector: "p" })).toBeInTheDocument();
    expect(screen.getByText(/merek & tipe mobil wajib diisi/i)).toBeInTheDocument();
    expect(openSpy).not.toHaveBeenCalled();
  });

  it("opens WhatsApp booking link and shows confirmation for valid input", async () => {
    const user = userEvent.setup();
    render(<BookingAndLocation />);

    await user.type(screen.getByLabelText(/nama lengkap/i), "Budi Santoso");
    await user.type(screen.getByLabelText(/nomor whatsapp/i), "081234567890");
    await user.type(screen.getByLabelText(/merek & tipe mobil/i), "Toyota Avanza 2021");
    await user.selectOptions(
      screen.getByLabelText(/pilihan layanan/i),
      "Racksteer (Rack Steer & EPS)"
    );
    const dateInput = screen.getByLabelText(/rencana tanggal kunjungan/i);
    await user.clear(dateInput);
    await user.type(dateInput, "2099-12-25");
    await user.type(
      screen.getByLabelText(/catatan keluhan/i),
      "Bunyi klotok saat belok"
    );

    await user.click(
      screen.getByRole("button", { name: /kirim booking via whatsapp/i })
    );

    expect(openSpy).toHaveBeenCalledTimes(1);
    const [url, target] = openSpy.mock.calls[0];
    expect(target).toBe("_blank");
    expect(url).toContain("https://wa.me/");
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain("Budi Santoso");
    expect(decoded).toContain("Toyota Avanza 2021");
    expect(decoded).toContain("Racksteer (Rack Steer & EPS)");

    expect(
      screen.getByText(/pesan booking siap dikirim/i)
    ).toBeInTheDocument();
  });

  it("renders official Surakarta address and Google Maps iframe", () => {
    render(<BookingAndLocation />);
    expect(
      screen.getByText(
        /Jl\. Mr\. Sartono, Mojosongo, Kec\. Jebres, Kota Surakarta, Jawa Tengah 57127/i
      )
    ).toBeInTheDocument();
    const iframe = screen.getByTitle(/peta lokasi bless auto surakarta/i);
    expect(iframe).toHaveAttribute("loading", "lazy");
  });
});
