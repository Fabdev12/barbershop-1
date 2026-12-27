import { ArrowUpRight } from "lucide-react";
import { site } from "../../data/site";
export function BookButton({
  children = "Agendar horário",
  dark = false,
}: {
  children?: string;
  dark?: boolean;
}) {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-5 border px-5 py-3 text-[10px] font-bold uppercase tracking-[.14em] transition-all duration-300 ${dark ? "border-black/30 text-black hover:bg-black hover:text-white" : "border-white/45 text-white hover:bg-white hover:text-white"}`}
    >
      {children}
      <span className="grid h-7 w-7 place-items-center border border-current/30 transition-transform group-hover:rotate-45">
        <ArrowUpRight size={14} />
      </span>
    </a>
  );
}
