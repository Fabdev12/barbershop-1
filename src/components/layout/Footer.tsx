import {
  ArrowUpRight,
  Instagram,
  Facebook,
  MapPin,
  Clock,
  Phone,
} from "lucide-react";
import { Container } from "../ui/Container";
import { site } from "../../data/site";

export function Footer() {
  return (
    <footer id="contato" className="bg-[#080808] text-white">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <a
              href="#inicio"
              className="display-font text-3xl font-bold leading-[.8]"
            >
              BLADE
              <br />
              <span className="text-[#c7ad87]">HUB</span>
            </a>
            <p className="mt-7 max-w-xs text-xs leading-6 text-white/45">
              Mais do que um corte. Um espaço dedicado à sua identidade, estilo
              e confiança.
            </p>
          </div>
          <div>
            <h3 className="section-kicker mb-6">Horários</h3>
            <ul className="space-y-3 text-xs text-white/55">
              {site.hours.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="section-kicker mb-6">Localização</h3>
            <p className="flex gap-2 text-xs leading-6 text-white/55">
              <MapPin size={14} className="mt-1 shrink-0" />
              {site.address}
            </p>
            <a
              href="https://maps.google.com/?q=27+Division+St+New+York"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#c7ad87]"
            >
              Como chegar <ArrowUpRight size={13} />
            </a>
          </div>
          <div>
            <h3 className="section-kicker mb-6">Vamos conversar?</h3>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm hover:text-[#c7ad87]"
            >
              <Phone size={14} />
              {site.phoneLabel}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 block text-xs text-white/55 hover:text-white"
            >
              {site.email}
            </a>
            <div className="mt-6 flex gap-4">
              <a href={site.instagram} aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="Facebook">
                <Facebook size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/15 pt-6 text-[9px] uppercase tracking-widest text-white/35">
          <div className="flex flex-col justify-between gap-3 md:flex-row">
            <span>© 2026 Blade Hub. Todos os direitos reservados.</span>
            <a href="#inicio" className="hover:text-white">
              Voltar ao topo ↑
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
