import { describe, it, expect } from "vitest";
import {
  buildGeneralWhatsAppUrl,
  buildSymptomWhatsAppUrl,
  buildServiceWhatsAppUrl,
  buildBookingWhatsAppUrl,
  formatIndonesianDate,
  validateBookingForm,
} from "./whatsapp";
import { siteConfig } from "@/data/site-config";

describe("whatsapp helpers", () => {
  it("builds a general WhatsApp consultation URL using siteConfig number", () => {
    const url = buildGeneralWhatsAppUrl();
    expect(url).toContain(`https://wa.me/${siteConfig.contact.whatsappNumber}?text=`);
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain("Bless Auto");
  });

  it("builds a custom WhatsApp URL with encoded text", () => {
    const url = buildGeneralWhatsAppUrl("Halo & tanya harga?");
    expect(url).toBe(
      `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent("Halo & tanya harga?")}`
    );
  });

  it("builds a symptom-specific WhatsApp URL containing the symptom title", () => {
    const url = buildSymptomWhatsAppUrl('Bunyi "Gluduk-Gluduk" di Jalan Rusak');
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain('Bunyi "Gluduk-Gluduk" di Jalan Rusak');
    expect(decoded).toContain("Bless Auto");
  });

  it("builds a service-specific WhatsApp URL containing the service name", () => {
    const url = buildServiceWhatsAppUrl("Racksteer (Rack Steer & EPS)");
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain("Racksteer (Rack Steer & EPS)");
  });

  it("formats ISO dates into readable Indonesian dates", () => {
    expect(formatIndonesianDate("2026-12-22")).toBe("22 Desember 2026");
    expect(formatIndonesianDate("2026-01-05")).toBe("5 Januari 2026");
  });

  it("builds a structured multi-line WhatsApp booking message", () => {
    const url = buildBookingWhatsAppUrl({
      name: "Budi Santoso",
      phone: "081234567899",
      carModel: "Toyota Innova 2019",
      service: "Racksteer (Rack Steer & EPS)",
      preferredDate: "2026-12-22",
      notes: "Setir bunyi klotok saat melewati jalan bergelombang",
    });
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain(
      "Halo Admin Bless Auto Surakarta, saya ingin booking jadwal servis kaki-kaki:"
    );
    expect(decoded).toContain("- Nama: Budi Santoso");
    expect(decoded).toContain("- No. WhatsApp: 081234567899");
    expect(decoded).toContain("- Mobil: Toyota Innova 2019");
    expect(decoded).toContain("- Layanan: Racksteer (Rack Steer & EPS)");
    expect(decoded).toContain("- Rencana Kunjungan: 22 Desember 2026");
    expect(decoded).toContain(
      "- Keluhan: Setir bunyi klotok saat melewati jalan bergelombang"
    );
    expect(decoded).toContain("Mohon info ketersediaan jadwalnya. Terima kasih!");
  });

  it("omits empty notes gracefully in booking message", () => {
    const url = buildBookingWhatsAppUrl({
      name: "Rina",
      phone: "081298765432",
      carModel: "Honda HR-V 2022",
      service: "Inspeksi & Pengecekan Kaki-Kaki",
      preferredDate: "2026-12-24",
      notes: "   ",
    });
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).not.toContain("- Keluhan:");
  });
});

describe("validateBookingForm", () => {
  const validValues = {
    name: "Budi Santoso",
    phone: "081234567890",
    carModel: "Toyota Avanza 2021",
    service: "Kaki-Kaki",
    preferredDate: "2026-12-25",
    notes: "Bunyi di depan kiri",
  };

  it("returns empty errors object for valid Indonesian booking values", () => {
    expect(validateBookingForm(validValues, "2026-12-20")).toEqual({});
  });

  it("accepts +62 and 62 Indonesian mobile formats with dashes or spaces", () => {
    expect(
      validateBookingForm({ ...validValues, phone: "+62 812-3456-7890" }, "2026-12-20")
    ).toEqual({});
    expect(
      validateBookingForm({ ...validValues, phone: "6281234567890" }, "2026-12-20")
    ).toEqual({});
  });

  it("reports validation errors for missing fields, invalid phone, and past dates", () => {
    const errors = validateBookingForm(
      {
        name: "A",
        phone: "12345",
        carModel: "",
        service: "",
        preferredDate: "2026-12-19",
        notes: "",
      },
      "2026-12-20"
    );
    expect(errors.name).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.carModel).toBeDefined();
    expect(errors.service).toBeDefined();
    expect(errors.preferredDate).toBeDefined();
  });
});
