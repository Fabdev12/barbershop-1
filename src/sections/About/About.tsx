import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "../../components/ui/Container";
import { BookButton } from "../../components/ui/BookButton";
import { photos, site } from "../../data/site";

const points = [
  "Atendimento personalizado",
  "Técnicas atuais e clássicas",
  "Produtos profissionais selecionados",
  "Ambiente confortável e acolhedor",
];

export function About() {
  return (
    <section className="overflow-hidden bg-[#f1f0ed] py-24 text-neutral-950 md:py-32">
      <Container className="grid items-center gap-12 md:grid-cols-[.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >
          <p className="section-kicker mb-4">Por que escolher a Blade Hub</p>
          <h2 className="section-title text-5xl md:text-6xl">
            Seu visual em
            <br />
            boas mãos.
          </h2>
          <p className="mt-6 max-w-lg text-xs leading-7 text-neutral-600">
            Sou {site.barber}, barbeiro por paixão e profissão. Meu compromisso
            é entender seu estilo e transformar cada atendimento em uma
            experiência única.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 text-xs text-neutral-700"
              >
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#c7ad87]">
                  <Check size={12} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <BookButton dark>Agendar atendimento</BookButton>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-[550px]"
        >
          <div className="image-reveal h-[480px] md:h-[600px]">
            <img
              src={photos.barber}
              alt={`Retrato do barbeiro ${site.barber}`}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-5 -left-4 max-w-[230px] bg-black px-6 py-5 text-white shadow-xl md:-left-12 md:px-8">
            <p className="display-font text-xl leading-tight">
              “Seu estilo fala antes mesmo de você.”
            </p>
            <p className="mt-3 text-[8px] uppercase tracking-[.2em] text-[#c7ad87]">
              — {site.barber}
            </p>
          </div>
          <div className="absolute -right-3 top-8 hidden rotate-90 text-[9px] uppercase tracking-[.3em] text-neutral-500 md:block">
            Barber since 2014
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
