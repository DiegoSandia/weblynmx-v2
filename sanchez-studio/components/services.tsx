import { MEDIA } from "@/lib/media";
import { Reveal } from "./motion/reveal";
import { SectionHeading } from "./section-heading";
import { MediaFrame } from "./media-frame";
import { PinnedGallery, type ItemGaleria } from "./pinned-gallery";

const SERVICES = [
  {
    title: "Producción de video",
    detail: "contenido de marca y redes, grabado y editado por nosotros.",
  },
  {
    title: "Desarrollo web y sistemas digitales",
    detail: "sitios, landing pages y herramientas a la medida, no plantillas.",
  },
  {
    title: "Redes sociales y estrategia de contenido",
    detail: "manejo de cuenta, calendario y community management.",
  },
  {
    title: "Pauta paga con seguimiento técnico real",
    detail:
      "Meta Ads y Google Ads, con tracking y landing configurados por el mismo equipo que corre la campaña.",
  },
  {
    title: "Paquetes integrados",
    detail: "todo el embudo bajo una sola relación de trabajo.",
  },
];

/** Cada imagen con el servicio que le toca, en el mismo orden. */
const GALERIA: ItemGaleria[] = MEDIA.servicios.map((media, i) => ({
  media,
  title: SERVICES[i].title,
  detail: SERVICES[i].detail,
}));

const OFFSET = ["", "sm:mt-10", "", "sm:mt-10", ""];
const PARALLAX = [6, 11, 8, 13, 9];

export function Services({ index }: { index: string }) {
  return (
    <section id="que-hacemos" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      {/* De lg en adelante el encabezado vive dentro de la galería anclada. */}
      <div className="shell lg:hidden">
        <SectionHeading index={index} title="Qué hacemos" />
      </div>

      {/*
        Hasta md: carrusel con snap en celular, retícula en tablet.

        Cada tarjeta lleva su título y su línea, igual que en la galería anclada
        de desktop. Antes iban mudas y la lista completa se repetía abajo: el
        visitante deslizaba cinco imágenes abstractas que no explicaban nada y
        recién después leía qué eran. Con el texto en la tarjeta, la lista de
        abajo sobra — y la sección se acorta casi a la mitad.
      */}
      <Reveal delay={0.08} className="lg:hidden">
        <div className="mt-14 flex snap-row gap-4 overflow-x-auto px-6 pb-2 sm:mx-auto sm:grid sm:max-w-shell sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-8">
          {GALERIA.map((item, i) => (
            <figure
              key={item.media.id}
              className={`snap-item w-[68vw] shrink-0 sm:w-auto ${OFFSET[i]}`}
            >
              <MediaFrame
                media={item.media}
                parallax={PARALLAX[i]}
                sizes="(max-width: 640px) 68vw, 30vw"
              />

              <figcaption className="mt-4">
                <span className="text-[0.72rem] tabular-nums tracking-[0.2em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-[1.05rem] font-medium leading-snug tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">
                  {item.detail}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>

      {/*
        Señal de que hay más de lado. Sin esto, en celular se ve una tarjeta y
        media y nada dice que falten tres servicios.
      */}
      <Reveal delay={0.12} className="sm:hidden">
        <p className="shell mt-5 flex items-center gap-2.5 text-[0.8rem] tracking-[0.02em] text-muted">
          <span aria-hidden="true" className="h-px w-6 bg-line" />
          Desliza para ver los {GALERIA.length} servicios
        </p>
      </Reveal>

      {/*
        De lg en adelante: la sección se ancla y las tarjetas pasan de lado,
        cada una con su título y su línea. Ahí las tarjetas SON el contenido,
        así que la lista de abajo no se repite — se oculta.
      */}
      <PinnedGallery items={GALERIA} eyebrow={index} title="Qué hacemos" />
    </section>
  );
}
