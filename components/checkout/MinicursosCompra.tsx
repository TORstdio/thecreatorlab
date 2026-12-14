import Image from "next/image";
import Link from "next/link";
import CtaMinicurso from "@/components/minicurso/CtaMinicurso";
import { metaMinicurso, minicursos, precioMinicurso } from "@/lib/minicursos";

/**
 * Inscripción: los módulos que se venden por separado, con su botón de pago
 * directo a Hotmart, para que desde esta página se pueda comprar cualquier opción.
 */
export default function MinicursosCompra() {
  const precio = `${precioMinicurso()} USD`;

  return (
    <section
      id="minicursos"
      aria-labelledby="minicursos-titulo"
      data-cursor="purple"
      className="scroll-mt-6 border-t-[1.5px] border-dashed border-ink/40 px-5 lg:px-14 pt-12 lg:pt-20 pb-12 lg:pb-24 flex flex-col gap-8 lg:gap-12"
    >
      <header className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
        <div className="flex flex-col gap-3">
          <p className="font-narrow font-bold text-xs lg:text-[13px] tracking-[0.22em] text-purple">
            O TOMA UN MÓDULO POR SEPARADO
          </p>
          <h2 id="minicursos-titulo" className="leading-none">
            <span className="block font-serif-d text-ink text-[34px] lg:text-[52px]">
              ¿Solo necesitas
            </span>
            <span className="block font-script text-purple text-[34px] lg:text-[52px] leading-[1.15]">
              una parte?
            </span>
          </h2>
        </div>
        <p className="max-w-[420px] text-[15px] lg:text-base leading-[1.55] text-muted">
          Cada módulo cuesta {precio}. Elige el que necesitas y paga directo en Hotmart.
        </p>
      </header>

      <ul className="grid gap-8 md:grid-cols-3 md:gap-x-5 lg:gap-x-14">
        {minicursos.map((m) => (
          <li key={m.slug} className="flex flex-col gap-4">
            <Link
              href={`/${m.slug}`}
              className="block overflow-hidden rounded-[18px] border-2 border-ink shadow-[4px_4px_0_0_#1c1a17] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#1c1a17]"
            >
              <Image src={m.portada} alt="" sizes="(min-width: 768px) 33vw, 100vw" className="w-full h-auto" />
              <span className="sr-only">Ver el temario de {m.nombre}</span>
            </Link>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-bold text-lg leading-snug text-ink">{m.promesa}</p>
                <p className="font-narrow font-semibold text-[13px] tracking-[0.1em] uppercase text-muted mt-1">
                  {metaMinicurso(m)}
                </p>
              </div>
              <p className="shrink-0 flex items-baseline gap-1">
                <span className="font-display text-[30px] leading-none text-ink">{precioMinicurso()}</span>
                <span className="font-narrow font-bold text-xs tracking-[0.08em] text-muted">USD</span>
              </p>
            </div>

            <div className="mt-auto flex flex-col gap-2.5">
              <CtaMinicurso
                curso={m}
                data-cursor="purple"
                className={`btn-hard block w-full text-center ${m.acento} text-ink border-2 border-ink rounded-full py-3.5 text-[15px] font-bold shadow-[3px_3px_0_0_#1c1a17]`}
              >
                Comprar {m.nombre} por {precio}
              </CtaMinicurso>
              <Link
                href={`/${m.slug}`}
                className="text-center text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink transition-colors"
              >
                Ver temario de {m.nombre}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
