import Image from "next/image";
import CheckoutLink from "@/components/CheckoutLink";
import { PRECIO, PRECIO_REGULAR } from "@/lib/oferta";
import logo from "@/public/logo-creator-lab.png";

const chips = ["7 MÓDULOS", "17 CLASES", "2 CREATOR TALKS", "100% ONLINE · A TU RITMO"];

/** Portada del curso completo, con la misma composición que las de los módulos. */
function Portada() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-square overflow-hidden rounded-[18px] border-2 border-ink shadow-[4px_4px_0_0_#1c1a17] bg-[radial-gradient(120%_90%_at_70%_20%,#7d7bff_0%,#5c5af6_38%,#2a22c9_100%)] text-canvas p-[5.5%] flex flex-col [container-type:inline-size]"
    >
      <div className="flex items-center justify-between">
        <span className="font-narrow font-bold text-[3.2cqw] tracking-[0.14em]">
          CURSO ONLINE
        </span>
        <span className="rounded-full bg-butter text-ink px-[2.6cqw] py-[1cqw] font-narrow font-bold text-[3.2cqw] tracking-[0.1em]">
          CURSO COMPLETO
        </span>
      </div>

      <div className="mt-auto">
        <p className="font-display text-[5.6cqw] leading-tight">
          THE CREATOR PLAYBOOK:
        </p>
        <p className="font-display text-[24cqw] leading-[0.95] tracking-[-0.01em]">
          TODO
        </p>
        <p className="font-serif-d italic text-[6.4cqw] leading-tight mt-[1cqw]">
          Los 7 módulos y las Creator Talks
        </p>
      </div>

      <div className="mt-[6cqw] flex items-end justify-between">
        <span className="font-narrow font-bold text-[3.2cqw] tracking-[0.14em]">
          17 CLASES · 2 TALKS
        </span>
        <Image src={logo} alt="" className="w-[15%] h-auto" />
      </div>
    </div>
  );
}

/**
 * Inscripción: el curso completo ($129), con el mismo tratamiento que los módulos
 * de $45 pero en grande. Lleva el id que usa la barra de pago móvil.
 */
export default function CursoCompleto() {
  return (
    <section
      id="curso-completo"
      aria-labelledby="curso-completo-titulo"
      data-cursor="purple"
      className="scroll-mt-6 border-t-[1.5px] border-dashed border-ink/40 px-5 lg:px-14 pt-12 lg:pt-20 pb-4 lg:pb-8 flex flex-col gap-8 lg:gap-12"
    >
      <header className="flex flex-col gap-3">
        <p className="font-narrow font-bold text-xs lg:text-[13px] tracking-[0.22em] text-purple">
          O LLÉVATE TODO EL PLAYBOOK
        </p>
        <h2 id="curso-completo-titulo" className="leading-none">
          <span className="block font-serif-d text-ink text-[34px] lg:text-[52px]">El curso</span>
          <span className="block font-script text-purple text-[34px] lg:text-[52px] leading-[1.15]">
            completo.
          </span>
        </h2>
      </header>

      <div
        id="orden-movil"
        className="grid gap-6 md:grid-cols-3 md:gap-x-5 lg:gap-x-14 md:items-center"
      >
        <Portada />

        <div className="md:col-span-2 flex flex-col gap-5 lg:gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="bg-mint text-ink border-2 border-ink rounded-full px-3 py-1 font-narrow font-bold text-[11px] tracking-[0.06em]">
              PRECIO ESPECIAL
            </span>
            <span className="font-narrow font-semibold text-[13px] tracking-[0.1em] uppercase text-muted">
              Acceso de por vida
            </span>
          </div>

          <div>
            <p className="font-display uppercase text-ink text-[32px] lg:text-[48px] leading-none">
              The Creator Playbook
            </p>
            <p className="mt-3 max-w-[600px] text-base lg:text-lg leading-[1.5] text-muted">
              7 módulos y 2 Creator Talks para profesionalizar tu carrera como creador.
            </p>
          </div>

          <ul className="flex flex-wrap gap-2.5">
            {chips.map((c) => (
              <li
                key={c}
                className="rounded-full border-[1.5px] border-dashed border-ink px-4 py-[7px] font-narrow font-bold text-xs tracking-[0.06em]"
              >
                {c}
              </li>
            ))}
          </ul>

          <hr className="border-0 border-t-[1.5px] border-dashed border-ink/50" />

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <p className="flex items-baseline gap-3">
              <span className="font-display text-[52px] lg:text-[64px] leading-none text-ink">
                ${PRECIO}
              </span>
              <span className="flex flex-col">
                <span className="font-narrow font-bold text-sm tracking-[0.08em] text-muted">USD</span>
                <span className="text-sm text-muted line-through">antes ${PRECIO_REGULAR}</span>
              </span>
            </p>
            <div className="flex flex-col gap-2 lg:w-[360px]">
              <CheckoutLink
                data-cursor="purple"
                className="btn-hard block w-full text-center bg-butter text-ink border-2 border-ink rounded-full py-4 lg:py-[18px] text-base lg:text-[17px] font-bold shadow-[4px_4px_0_0_#1c1a17]"
              >
                Inscribirme por ${PRECIO} USD
              </CheckoutLink>
              <p className="text-center text-xs text-muted">
                Checkout seguro de Hotmart · Garantía de 7 días
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
