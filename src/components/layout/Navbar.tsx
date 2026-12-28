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
    <header className="sticky top-0 z-50 border-b-[3px] border-brand-orange bg-brand-blue/95 text-white shadow-sm shadow-brand-blue-dark/15 backdrop-blur-md">
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-brand-orange"
            aria-label="Bless Auto — Beranda"
          >
            <Image
              src="/images/brand/logo-horizontal-dark.png"
              alt="Bless Auto — Bengkel Spesialis Kaki-Kaki Mobil Surakarta"
              width={1322}
              height={369}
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
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-blue-50/90 transition-colors hover:bg-white/10 hover:text-brand-orange"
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
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-white/5 text-white transition-colors hover:bg-white/15 lg:hidden"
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
          className="border-t border-brand-orange/40 bg-brand-blue-dark lg:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-blue-50 transition-colors hover:bg-brand-orange/15 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-white/15 pt-4">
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
                    variant: "outlineLight",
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
                    variant: "outlineLight",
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
