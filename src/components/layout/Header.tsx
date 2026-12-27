import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Instagram } from "lucide-react";
import { Container } from "../ui/Container";
import { site } from "../../data/site";

const links = [
  ["Início", "#inicio"],
  ["Sobre", "#sobre"],
  ["Serviços", "#servicos"],
  ["Trabalhos", "#trabalhos"],
  ["Contato", "#contato"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/15 bg-black/20 backdrop-blur-[3px]">
      <Container className="flex h-[76px] items-center justify-between">
        <a
          href="#inicio"
          className="display-font text-xl font-bold leading-[.8] tracking-tight"
        >
          BLADE
          <br />
          <span className="text-[#c7ad87]">HUB</span>
        </a>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[9px] font-bold uppercase tracking-[.18em] text-white/75 transition hover:text-[#d7bd96]"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-5 md:flex">
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-white/75 hover:text-white"
          >
            <Instagram size={16} />
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="border border-white/50 px-4 py-2 text-[9px] font-bold uppercase tracking-widest hover:bg-[#c7ad87] hover:text-black transition"
          >
            Agendar
          </a>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#090909] md:hidden"
          >
            <div className="flex flex-col gap-5 px-6 py-7">
              {links.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="text-xs uppercase tracking-[.2em] text-white/80"
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
