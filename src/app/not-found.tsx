import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-surface-white py-20 sm:py-28">
      <Container className="flex flex-col items-center text-center">
        <Image
          src="/images/brand/logo-icon-blue.png"
          alt="Ikon Bless Auto"
          width={96}
          height={76}
          className="h-16 w-auto opacity-90"
        />
        <p className="mt-6 font-display text-sm font-bold uppercase tracking-[0.16em] text-brand-orange-text">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-blue sm:text-4xl">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 max-w-md text-base leading-relaxed text-text-secondary">
          Maaf, halaman yang Anda cari mungkin telah dipindahkan atau alamatnya
          kurang tepat. Mari kembali ke jalur utama.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
          <Link
            href="/layanan"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            <Wrench className="h-4 w-4" aria-hidden="true" />
            Lihat Daftar Layanan
          </Link>
        </div>
      </Container>
    </section>
  );
}
