import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cursor from "@/components/Cursor";
import TermsModal from "@/components/TermsModal";
import BarraPago from "@/components/checkout/BarraPago";
import { ComoFunciona, Garantias, InstructoresAvatares } from "@/components/checkout/Confianza";
import MinicursosCompra from "@/components/checkout/MinicursosCompra";
import CursoCompleto from "@/components/checkout/CursoCompleto";
import { OrdenDesktop } from "@/components/checkout/Orden";
import { TemarioAcordeon, TemarioLista } from "@/components/checkout/Temario";
import logo from "@/public/logo-creator-lab.png";

export const metadata: Metadata = {
  title: "Inscripción — The Creator Playbook",
  description: "Toma un módulo de The Creator Playbook por separado o el curso completo.",
  // Página puente al pago: no debe competir con la home en buscadores.
  robots: { index: false, follow: false },
};

export default function Inscripcion() {
  return (
    <>
      <header data-cursor="butter" className="bg-purple">
        <div className="flex items-center justify-between px-5 lg:px-14 py-3 lg:py-4">
          <Link href="/" aria-label="The Creator Lab — ver página completa">
            <Image src={logo} alt="The Creator Lab" className="h-8 lg:h-10 w-auto" priority />
          </Link>
          <p className="hidden lg:block font-narrow font-semibold text-[13px] tracking-[0.22em] text-canvas/85">
            CHECKOUT · THE CREATOR PLAYBOOK
          </p>
          <Link
            href="/"
            className="font-semibold text-[13px] lg:text-sm text-canvas hover:text-butter transition-colors"
          >
            <span aria-hidden="true" className="hidden lg:inline">
              ←{" "}
            </span>
            Ver página completa
          </Link>
        </div>
      </header>

      <main data-cursor="purple" className="grow pb-24 lg:pb-0">
        <MinicursosCompra />
        <CursoCompleto />

        <div className="px-5 lg:px-14 pt-12 lg:pt-20 pb-8 lg:pb-20 lg:grid lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-16 lg:items-start">
          <section aria-labelledby="temario" className="flex flex-col gap-4 lg:gap-6">
            <p className="font-narrow font-bold text-xs lg:text-[13px] tracking-[0.22em] text-purple">
              EL TEMARIO <span className="hidden lg:inline">DEL CURSO COMPLETO</span>
            </p>
            <h2 id="temario" className="leading-none">
              <span className="block font-serif-d text-ink text-[34px] lg:text-[52px]">
                Todo el Playbook,
              </span>
              <span className="block font-script text-purple text-[34px] lg:text-[52px] leading-[1.15]">
                en un vistazo.
              </span>
            </h2>
            <TemarioLista />
            <TemarioAcordeon />
          </section>

          <aside className="mt-8 lg:mt-0 lg:sticky lg:top-8 flex flex-col gap-[22px]">
            <div className="hidden lg:block">
              <OrdenDesktop />
            </div>
            <Garantias />
            <ComoFunciona />
            <InstructoresAvatares />
          </aside>
        </div>
      </main>

      <footer className="border-t border-ink/15 px-5 lg:px-14 py-6 flex flex-col lg:flex-row items-center justify-between gap-3 font-narrow font-semibold text-xs tracking-[0.08em] uppercase text-muted">
        <span>© 2026 The Creator Lab</span>
        <div className="flex items-center gap-4">
          <TermsModal triggerClassName="uppercase hover:text-ink transition-colors" />
          <span>Privacidad</span>
        </div>
        <a
          href="https://www.instagram.com/thecreatorlab.mx/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-ink transition-colors"
        >
          @thecreatorlab.mx
        </a>
      </footer>

      <BarraPago soloDespues />
      <Cursor />
    </>
  );
}
