import { motion } from "motion/react";
import { Container } from "../../components/ui/Container";
import { BookButton } from "../../components/ui/BookButton";
import { photos } from "../../data/site";

const stats = [
  ["10", "Anos de experiência"],
  ["15", "Prêmios conquistados"],
  ["20", "Estilos de barba"],
  ["450", "Clientes por mês"],
];

export function Intro() {
  return (
    <section
      id="sobre"
      className="bg-[#f4f3f0] py-24 text-neutral-950 md:py-32"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative hidden h-[300px] md:block"
          >
            <div className="image-reveal absolute left-0 top-0 h-[205px] w-[75%]">
              <img
                src={photos.introLeft}
                alt="Detalhe de um atendimento na barbearia"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="image-reveal absolute bottom-0 right-0 h-[175px] w-[65%] border-[7px] border-[#f4f3f0]">
              <img
                src={photos.introRight}
                alt="Cliente recebendo acabamento na barba"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <p className="section-kicker mb-4">A arte de cuidar do visual</p>
            <h2 className="section-title text-4xl md:text-5xl">
              Muito mais que um
              <br />
              bom corte.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-xs leading-7 text-neutral-600">
              Acreditamos que estilo é uma forma de expressão. Por isso, unimos
              técnica, atenção aos detalhes e um ambiente pensado para você se
              sentir à vontade.
            </p>
            <div className="mt-7">
              <BookButton dark>Marque uma visita</BookButton>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="image-reveal hidden h-[280px] lg:block"
          >
            <img
              src={photos.barber}
              alt="Barbeiro profissional"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-neutral-300 pt-9 md:grid-cols-4">
          {stats.map(([number, label], i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="display-font text-4xl font-bold md:text-5xl">
                {number}
                <span className="text-[#a68c65]">+</span>
              </p>
              <p className="mt-2 text-[9px] uppercase tracking-[.13em] text-neutral-500">
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
