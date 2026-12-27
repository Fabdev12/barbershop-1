import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react";
import { Container } from "../../components/ui/Container";
import { photos } from "../../data/site";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const next = () =>
    setActive((current) =>
      current === null ? 0 : (current + 1) % photos.gallery.length,
    );
  const previous = () =>
    setActive((current) =>
      current === null
        ? 0
        : (current - 1 + photos.gallery.length) % photos.gallery.length,
    );
  return (
    <section
      id="trabalhos"
      className="bg-[#f8f7f4] py-24 text-neutral-950 md:py-32"
    >
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-kicker mb-4">Nosso portfólio</p>
            <h2 className="section-title text-5xl md:text-6xl">
              Estilo em cada
              <br />
              detalhe.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-6 text-neutral-500">
            Um pouco do nosso trabalho. Explore os cortes, acabamentos e
            transformações realizados por aqui.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {photos.gallery.map((photo, i) => (
            <motion.button
              key={photo}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
              className="image-reveal group relative aspect-[1/1] cursor-zoom-in text-left"
            >
              <img
                src={photo}
                alt={`Trabalho de barbearia ${i + 1}`}
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 grid place-items-center bg-black/0 text-white opacity-0 transition group-hover:bg-black/35 group-hover:opacity-100">
                <ZoomIn size={26} />
              </span>
            </motion.button>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="outline-button inline-flex items-center gap-5 border border-black/40 px-6 py-3 text-[9px] font-bold uppercase tracking-widest"
          >
            Veja mais no Instagram <ArrowRight size={14} />
          </a>
        </div>
      </Container>
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button
              aria-label="Fechar imagem"
              onClick={() => setActive(null)}
              className="absolute right-6 top-6 text-white"
            >
              <X size={28} />
            </button>
            <button
              aria-label="Imagem anterior"
              onClick={(e) => {
                e.stopPropagation();
                previous();
              }}
              className="absolute left-4 z-10 text-white md:left-10"
            >
              <ArrowLeft size={28} />
            </button>
            <motion.img
              key={active}
              src={photos.gallery[active]}
              alt={`Trabalho ampliado ${active + 1}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-h-[85vh] max-w-[85vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              aria-label="Próxima imagem"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 z-10 text-white md:right-10"
            >
              <ArrowRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
