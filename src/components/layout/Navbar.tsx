"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";
import { siteConfig } from "@/data/site-config";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Cek Gejala", href: "/#gejala" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Kontak", href: "/kontak" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-brand-orange rounded-lg"
            aria-label="Bless Auto — Beranda"
          >
            <Image
              src="/images/brand/logo-horizontal-light.png"
              alt="Bless Auto — Bengkel Spesialis Kaki-Kaki Mobil Surakarta"
              width={1304}
              height={370}
              priority
              className="h-9 w-auto md:h-10"
            />
          </Link>

          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-brand-blue-tint/70 hover:text-brand-blue"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/#booking"
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "text-sm",
              })}
            >
              Booking Servis
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-brand-blue transition-colors hover:bg-brand-blue-tint lg:hidden cursor-pointer"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border-subtle bg-white lg:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-text-primary transition-colors hover:bg-brand-blue-tint hover:text-brand-blue"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-border-subtle pt-4">
              <Link
                href="/#booking"
                onClick={closeMenu}
                className={buttonVariants({
                  variant: "primary",
                  size: "md",
                  className: "w-full",
                })}
              >
                Booking Servis
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className={buttonVariants({
                    variant: "secondary",
                    size: "sm",
                    className: "w-full",
                  })}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={siteConfig.maps.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: "w-full",
                  })}
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Maps
                </a>
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
