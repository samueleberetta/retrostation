import { LINKS } from "@/lib/links";
import { ArrowIcon, EbayLogo, InstagramIcon, VintedLogo } from "./icons";

const platforms = [
  {
    name: "Vinted",
    href: LINKS.vinted,
    description: "Il nostro negozio su Vinted: console, giochi e accessori disponibili.",
    cta: "VAI SU VINTED",
    logo: (
      <span className="inline-flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-[#007782] text-white">
        <VintedLogo className="w-6 h-6 sm:w-8 sm:h-8" />
      </span>
    ),
    accent: "from-[#09B1BA] to-[#007782]",
    ring: "hover:border-[#09B1BA]",
  },
  {
    name: "eBay",
    href: LINKS.ebay,
    description: "Tutte le nostre inserzioni su eBay, con spedizione e pagamento protetti.",
    cta: "VAI SU EBAY",
    logo: (
      <span className="inline-flex items-center justify-center h-11 sm:h-14 px-3 sm:px-4 rounded-xl bg-white">
        <EbayLogo className="h-6 sm:h-8 w-auto" id="ebay-card" />
      </span>
    ),
    accent: "from-[#3665F3] to-[#0654BA]",
    ring: "hover:border-[#3665F3]",
  },
  {
    name: "Instagram",
    href: LINKS.instagram,
    description: "Novità, arrivi e dietro le quinte. Scrivici in DM per qualsiasi cosa.",
    cta: "SEGUICI",
    logo: (
      <span className="inline-flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 text-white">
        <InstagramIcon className="w-6 h-6 sm:w-7 sm:h-7" />
      </span>
    ),
    accent: "from-yellow-400 via-pink-500 to-purple-600",
    ring: "hover:border-pink-500",
  },
];

export default function PlatformLinks() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
      {platforms.map((p) => (
        <a
          key={p.name}
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group flex flex-col bg-retro-card rounded-2xl border border-retro-border p-4 sm:p-6 transition-all hover:-translate-y-1 ${p.ring}`}
        >
          <div className="mb-3 sm:mb-4">{p.logo}</div>
          <h3 className="font-heading font-semibold text-lg sm:text-xl tracking-wider text-text-dark mb-1 sm:mb-2">{p.name}</h3>
          <p className="text-text-medium text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 flex-1">{p.description}</p>
          <span className={`self-start w-full max-w-[280px] md:max-w-none md:w-[262px] inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r ${p.accent} text-white px-5 py-2.5 sm:px-6 sm:py-3 font-heading font-semibold text-sm sm:text-base tracking-wider group-hover:opacity-90 transition-opacity`}>
            {p.cta}
            <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </a>
      ))}
    </div>
  );
}
