"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button, buttonVariants } from "@/components/ui/Button";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site-config";
import {
  buildBookingWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  getTodayIsoDate,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
} from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

const serviceSelectOptions = [
  ...services.map((service) => service.name),
  "Belum yakin / Ingin cek kaki-kaki dulu",
];

const inputBaseClass =
  "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-text-primary placeholder:text-text-muted/70 transition-colors focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20";

export function BookingAndLocation() {
  const [values, setValues] = useState<BookingFormValues>({
    name: "",
    phone: "",
    carModel: "",
    service: serviceSelectOptions[serviceSelectOptions.length - 1],
    preferredDate: "",
    notes: "",
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const todayIso = getTodayIsoDate();

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(values, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    const whatsappUrl = buildBookingWhatsAppUrl(values);
    setErrors({});
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="booking"
      className="scroll-mt-20 bg-surface-muted py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Reservasi & Lokasi"
          title="Jadwalkan Servis atau Kunjungi Bengkel Kami"
          subtitle="Isi formulir singkat di bawah untuk membuat jadwal via WhatsApp, atau langsung temukan rute menuju bengkel Bless Auto di Mojosongo, Surakarta."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12">
          {/* Booking Form */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-border-subtle border-t-4 border-t-brand-orange bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-xl font-bold text-brand-blue">
                Form Booking Jadwal via WhatsApp
              </h3>
              <p className="mt-1.5 text-sm text-text-secondary">
                Tanpa akun & tanpa biaya booking. Pesan akan terformat otomatis
                untuk dikirim ke Admin Bless Auto.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-4"
              >
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-semibold text-text-primary"
                  >
                    Nama Lengkap <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    aria-invalid={Boolean(errors.name)}
                    className={cn(
                      inputBaseClass,
                      errors.name ? "border-red-500" : "border-border-subtle"
                    )}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-text-primary"
                    >
                      Nomor WhatsApp <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="081234567890"
                      aria-invalid={Boolean(errors.phone)}
                      className={cn(
                        inputBaseClass,
                        errors.phone ? "border-red-500" : "border-border-subtle"
                      )}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-semibold text-text-primary"
                    >
                      Rencana Tanggal Kunjungan{" "}
                      <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="booking-date"
                      name="preferredDate"
                      type="date"
                      required
                      min={todayIso}
                      value={values.preferredDate}
                      onChange={(e) =>
                        updateField("preferredDate", e.target.value)
                      }
                      aria-invalid={Boolean(errors.preferredDate)}
                      className={cn(
                        inputBaseClass,
                        errors.preferredDate
                          ? "border-red-500"
                          : "border-border-subtle"
                      )}
                    />
                    {errors.preferredDate && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-car"
                    className="block text-sm font-semibold text-text-primary"
                  >
                    Merek & Tipe Mobil{" "}
                    <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="booking-car"
                    name="carModel"
                    type="text"
                    required
                    value={values.carModel}
                    onChange={(e) => updateField("carModel", e.target.value)}
                    placeholder="Contoh: Toyota Avanza 2021"
                    aria-invalid={Boolean(errors.carModel)}
                    className={cn(
                      inputBaseClass,
                      errors.carModel ? "border-red-500" : "border-border-subtle"
                    )}
                  />
                  {errors.carModel && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.carModel}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-semibold text-text-primary"
                  >
                    Pilihan Layanan / Keluhan{" "}
                    <span className="text-brand-orange">*</span>
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => updateField("service", e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    className={cn(
                      inputBaseClass,
                      errors.service ? "border-red-500" : "border-border-subtle"
                    )}
                  >
                    {serviceSelectOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-text-primary"
                  >
                    Catatan Keluhan Tambahan{" "}
                    <span className="text-xs font-normal text-text-muted">
                      (opsional)
                    </span>
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    value={values.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    placeholder="Contoh: Bunyi gluduk di roda depan kiri saat lewat polisi tidur"
                    className={cn(inputBaseClass, "border-border-subtle")}
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="mt-2 w-full font-bold"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Kirim Booking via WhatsApp
                </Button>
              </form>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Pesan booking siap dikirim!
                      </p>
                      <p className="mt-1 text-emerald-800">
                        Tab WhatsApp telah dibuka otomatis. Jika jendela belum
                        terbuka, silakan klik tautan berikut:
                      </p>
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                      >
                        Buka WhatsApp Sekarang
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Location & Google Maps */}
          <div id="lokasi" className="scroll-mt-24 lg:col-span-6">
            <div className="flex h-full flex-col gap-5">
              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm">
                <iframe
                  title="Peta Lokasi Bless Auto Surakarta"
                  src={siteConfig.maps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[280px] w-full border-0 sm:h-[320px] lg:h-[340px]"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-2xl border border-border-subtle border-t-4 border-t-brand-blue bg-white p-6 shadow-sm">
                <div className="space-y-4">
                  <a
                    href={siteConfig.maps.directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 rounded-xl p-1 -m-1 transition-colors hover:bg-brand-orange-tint/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange text-white">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-text-muted">
                        Alamat Bengkel
                      </p>
                      <p className="mt-0.5 text-sm font-medium leading-relaxed text-text-primary transition-colors group-hover:text-brand-orange-text sm:text-[15px]">
                        {siteConfig.address.full}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange-tint text-brand-orange">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-text-muted">
                        Jam Operasional
                      </p>
                      <div className="mt-0.5 space-y-0.5 text-sm text-text-primary sm:text-[15px]">
                        {siteConfig.hours.map((entry) => (
                          <p key={entry.days}>
                            <span className="font-semibold">{entry.days}:</span>{" "}
                            {entry.time}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 rounded-xl p-1 -m-1 transition-colors hover:bg-brand-orange-tint/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange-tint text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-text-muted">
                        Telepon & WhatsApp
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-brand-blue transition-colors group-hover:text-brand-orange-text sm:text-[15px]">
                        {siteConfig.contact.phoneDisplay}
                      </p>
                    </div>
                  </a>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border-subtle pt-5 sm:grid-cols-2">
                  <a
                    href={siteConfig.maps.directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      variant: "secondary",
                      size: "md",
                      className: "w-full text-sm",
                    })}
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Buka Rute di Google Maps
                  </a>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      variant: "outline",
                      size: "md",
                      className: "w-full text-sm",
                    })}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat WhatsApp Langsung
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
