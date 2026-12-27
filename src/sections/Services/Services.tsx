import { motion } from "motion/react";
import {
  Scissors,
  UserRound,
  Sparkles,
  Smile,
  Droplets,
  Baby,
  ArrowUpRight,
} from "lucide-react";
import { Container } from "../../components/ui/Container";

const services = [
  {
    icon: Scissors,
    name: "Corte masculino",
    desc: "Do clássico ao contemporâneo, com acabamento preciso.",
  },
  {
    icon: UserRound,
    name: "Barba completa",
    desc: "Desenho, toalha quente e cuidado para valorizar seu rosto.",
  },
  {
    icon: Sparkles,
    name: "Barboterapia",
    desc: "Um ritual de relaxamento e hidratação para sua pele.",
  },
  {
    icon: Smile,
    name: "Acabamento",
    desc: "Contornos e detalhes para manter o visual sempre alinhado.",
  },
  {
    icon: Droplets,
    name: "Hidratação",
    desc: "Tratamentos para cabelo e barba com produtos selecionados.",
  },
  {
    icon: Baby,
    name: "Corte infantil",
    desc: "Um atendimento tranquilo e especial para os pequenos.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-[#080808] py-24 md:py-32">
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="section-kicker mb-4">Serviços premium</p>
            <h2 className="section-title max-w-xl text-5xl md:text-6xl">
              Tudo o que seu
              <br />
              estilo precisa.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-6 text-white/45">
            Nossa missão é fazer você sair daqui com a melhor versão do seu
            visual. Escolha seu próximo cuidado.
          </p>
        </div>
        <div className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, name, desc }, i) => (
            <motion.article
              key={name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.09, duration: 0.55 }}
              className="group border-t border-white/20 py-8"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/[.06] text-[#c7ad87] transition group-hover:bg-[#c7ad87] group-hover:text-black">
                  <Icon size={19} strokeWidth={1.4} />
                </span>
                <span className="text-[10px] text-white/30">0{i + 1}</span>
              </div>
              <h3 className="display-font text-2xl font-semibold uppercase tracking-wide">
                {name}
              </h3>
              <p className="mt-3 max-w-xs text-xs leading-6 text-white/45">
                {desc}
              </p>
              <a
                href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20os%20servi%C3%A7os."
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-white/80 transition group-hover:text-[#c7ad87]"
              >
                Saiba mais <ArrowUpRight size={13} />
              </a>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
