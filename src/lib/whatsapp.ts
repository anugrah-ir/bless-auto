import { siteConfig } from "@/data/site-config";

export interface BookingFormValues {
  name: string;
  phone: string;
  carModel: string;
  service: string;
  preferredDate: string;
  notes?: string;
}

export type BookingFormErrors = Partial<
  Record<keyof BookingFormValues, string>
>;

const INDONESIAN_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatIndonesianDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) {
    return isoDate;
  }
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = INDONESIAN_MONTHS[monthIndex];
  if (!monthName) {
    return isoDate;
  }
  return `${day} ${monthName} ${year}`;
}

export function buildGeneralWhatsAppUrl(customText?: string): string {
  const text =
    customText?.trim() ||
    "Halo Admin Bless Auto Surakarta, saya ingin konsultasi mengenai kondisi kaki-kaki mobil saya.";
  return createWhatsAppUrl(text);
}

export function buildSymptomWhatsAppUrl(symptomTitle: string): string {
  const text = `Halo Admin Bless Auto Surakarta, mobil saya mengalami gejala: ${symptomTitle}. Mohon info kemungkinan penyebab dan jadwal pengecekan. Terima kasih!`;
  return createWhatsAppUrl(text);
}

export function buildServiceWhatsAppUrl(serviceName: string): string {
  const text = `Halo Admin Bless Auto Surakarta, saya ingin konsultasi dan booking jadwal untuk layanan ${serviceName}. Mohon info ketersediaan slotnya. Terima kasih!`;
  return createWhatsAppUrl(text);
}

export function buildBookingWhatsAppUrl(payload: BookingFormValues): string {
  const formattedDate = formatIndonesianDate(payload.preferredDate);
  const lines = [
    "Halo Admin Bless Auto Surakarta, saya ingin booking jadwal servis kaki-kaki:",
    "",
    `- Nama: ${payload.name.trim()}`,
    `- No. WhatsApp: ${payload.phone.trim()}`,
    `- Mobil: ${payload.carModel.trim()}`,
    `- Layanan: ${payload.service.trim()}`,
    `- Rencana Kunjungan: ${formattedDate}`,
  ];

  const trimmedNotes = payload.notes?.trim();
  if (trimmedNotes) {
    lines.push(`- Keluhan: ${trimmedNotes}`);
  }

  lines.push("", "Mohon info ketersediaan jadwalnya. Terima kasih!");

  return createWhatsAppUrl(lines.join("\n"));
}

export function validateBookingForm(
  values: BookingFormValues,
  todayIso: string = getTodayIsoDate()
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = "Nama lengkap wajib diisi (minimal 2 karakter).";
  }

  const normalizedPhone = (values.phone || "").replace(/[\s\-()]/g, "");
  if (!/^(\+62|62|0)8\d{7,12}$/.test(normalizedPhone)) {
    errors.phone =
      "Masukkan nomor WhatsApp Indonesia yang valid (contoh: 081234567890).";
  }

  if (!values.carModel || values.carModel.trim().length < 3) {
    errors.carModel =
      "Merek & tipe mobil wajib diisi (contoh: Toyota Avanza 2021).";
  }

  if (!values.service || values.service.trim().length === 0) {
    errors.service = "Silakan pilih layanan atau opsi pengecekan awal.";
  }

  if (!values.preferredDate || !/^\d{4}-\d{2}-\d{2}$/.test(values.preferredDate)) {
    errors.preferredDate = "Pilih rencana tanggal kunjungan Anda.";
  } else if (values.preferredDate < todayIso) {
    errors.preferredDate = "Tanggal kunjungan tidak boleh sebelum hari ini.";
  }

  return errors;
}
