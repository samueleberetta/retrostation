import { Typewriter } from "@/components/ui/typewriter";
import PlatformLinks from "@/components/PlatformLinks";
import SellToUsButton from "@/components/SellToUsButton";
import { ArrowIcon } from "@/components/icons";
import { LINKS } from "@/lib/links";

// Testi del ritiro concordati con il cliente.
const ritiroCategorie = [
  {
    icon: "PlayStation",
    title: "PlayStation",
    text: "Console, giochi e accessori: dalla PS1 alla PS5, oltre a PSP e PS Vita.",
  },
  {
    icon: "Nintendo",
    title: "Nintendo",
    text: "Console, giochi e accessori: dal Nintendo DS e Wii fino a Switch, ma anche Game Boy, 3DS, GameCube, Nintendo 64, SNES e NES.",
  },
  {
    icon: "Xbox",
    title: "Xbox",
    text: "Console, giochi e accessori: Xbox Classic, Xbox 360, Xbox One e Xbox Series X/S.",
  },
  {
    icon: "Lotti",
    title: "Lotti e blocchi misti",
    text: "Giochi, console, cavi e accessori ritirati in un'unica soluzione.",
  },
];

const sellSteps = [
  {
    n: "1",
    title: "Inviaci le foto",
    text: `Mandaci su Instagram (${LINKS.instagramHandle}) le foto del materiale che vuoi cedere.`,
  },
  {
    n: "2",
    title: "Ne parliamo subito",
    text: "Ti rispondiamo in tempi rapidi e troviamo il modo migliore per chiudere insieme.",
  },
  {
    n: "3",
    title: "Ritiro e pagamento immediato",
    text: "Ritiriamo di persona in Brianza o organizziamo la spedizione, e paghiamo subito: in contanti o con bonifico istantaneo.",
  },
];

function CategoryIcon({ name }: { name: string }) {
  const baseClass = "w-full h-full";
  switch (name) {
    case "PlayStation":
      return (
        <svg viewBox="0 0 80 80" className={baseClass} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Corpo controller con impugnature */}
          <path d="M14 38 Q14 30 22 28 L34 28 Q38 28 40 32 Q42 28 46 28 L58 28 Q66 30 66 38 L68 50 Q70 60 62 62 Q56 62 54 58 L50 52 L30 52 L26 58 Q24 62 18 62 Q10 60 12 50 Z" />
          {/* D-pad sinistro */}
          <line x1="22" y1="40" x2="30" y2="40" />
          <line x1="26" y1="36" x2="26" y2="44" />
          {/* 4 tasti azione PlayStation a rombo */}
          <circle cx="54" cy="36" r="1.8" fill="currentColor" />
          <circle cx="60" cy="40" r="1.8" fill="currentColor" />
          <circle cx="54" cy="44" r="1.8" fill="currentColor" />
          <circle cx="48" cy="40" r="1.8" fill="currentColor" />
        </svg>
      );
    case "Nintendo":
      return (
        <svg viewBox="0 0 80 80" className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="10" y="20" width="60" height="40" rx="8" />
          <rect x="18" y="28" width="18" height="24" rx="3" />
          <rect x="44" y="28" width="18" height="24" rx="3" />
          <line x1="24" y1="37" x2="30" y2="37" />
          <line x1="27" y1="34" x2="27" y2="40" />
          <circle cx="50" cy="35" r="2" fill="currentColor" />
          <circle cx="56" cy="35" r="2" fill="currentColor" />
          <circle cx="53" cy="42" r="1.5" fill="currentColor" />
        </svg>
      );
    case "Xbox":
      return (
        <svg viewBox="0 0 80 80" className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="40" cy="40" r="22" />
          <line x1="33" y1="33" x2="47" y2="47" />
          <line x1="47" y1="33" x2="33" y2="47" />
          <circle cx="40" cy="40" r="12" />
        </svg>
      );
    case "Altre console":
      return (
        <svg viewBox="0 0 80 80" className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="15" y="25" width="50" height="10" rx="3" />
          <rect x="18" y="35" width="44" height="20" rx="2" />
          <circle cx="24" cy="30" r="2" fill="currentColor" />
          <rect x="30" y="28" width="20" height="4" rx="1" />
          <line x1="40" y1="55" x2="40" y2="60" />
          <rect x="30" y="60" width="20" height="3" rx="1" />
        </svg>
      );
    case "Lotti":
      return (
        <svg viewBox="0 0 80 80" className={baseClass} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 14 66 26 40 38 14 26Z" />
          <path d="M14 26v28l26 12 26-12V26" />
          <path d="M40 38v28" />
          <path d="M27 20l26 12" />
        </svg>
      );
    default:
      return null;
  }
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-12 md:pt-24 md:pb-14 px-4 text-center retro-scanlines">
        <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/10 via-retro-dark to-retro-dark" />
        <div className="absolute inset-0 pixel-grid" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="font-logo text-3xl sm:text-5xl md:text-7xl tracking-wider pl-[0.05em] mb-2">
            <span className="text-neon-blue neon-glow">RETRO</span>
            <span className="text-neon-purple">STATION</span>
          </h1>
          <p className="font-logo text-lg md:text-xl text-neon-blue/60 tracking-widest pl-[0.1em] mb-4">
            00&apos;s
          </p>
          <p className="font-logo text-xl md:text-3xl tracking-wider pl-[0.05em] mb-10">
            <span className="text-text-medium">RetroStation è </span>
            <Typewriter
              text={["nostalgia", "gaming", "passione"]}
              speed={110}
              waitTime={3500}
              deleteSpeed={70}
              className="text-neon-purple"
              cursorClassName="ml-1 text-neon-blue"
              cursorChar="_"
            />
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <a
              href="#dove-trovarci"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white px-5 py-2.5 text-sm sm:px-8 sm:py-3 sm:text-lg font-heading font-semibold tracking-wider hover:opacity-90 transition-opacity"
            >
              COMPRA DA NOI
            </a>
            <a
              href="#vendi-a-noi"
              className="group inline-flex items-center gap-2 rounded-lg border border-neon-purple/60 text-neon-purple px-5 py-2.5 text-sm sm:px-8 sm:py-3 sm:text-lg font-heading font-semibold tracking-wider hover:bg-neon-purple/10 hover:border-neon-purple transition-colors"
            >
              VENDI I TUOI GIOCHI
              <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Cosa facciamo */}
      <section className="pt-8 pb-12 sm:pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-logo text-2xl md:text-3xl text-center mb-4 tracking-wider pl-[0.05em]">
            <span className="text-neon-blue">COSA</span>{" "}
            <span className="text-neon-purple">FACCIAMO</span>
          </h2>
          <p className="text-text-medium text-center max-w-2xl mx-auto mb-8 sm:mb-10 text-base sm:text-lg">
            Compriamo e vendiamo videogiochi, console e accessori, recenti e vecchi, sia perfettamente funzionanti sia per ricambi: dalla PS1 alla PS5, PSP, Nintendo DS, Wii, Game Boy, Switch, Xbox e molto altro.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
            <div className="bg-retro-card rounded-2xl border border-retro-border p-5 sm:p-8 neon-box">
              <p className="font-heading font-semibold text-xs tracking-wider text-neon-blue mb-2">VENDIAMO</p>
              <h3 className="font-heading font-semibold text-lg md:text-2xl text-text-dark tracking-wider mb-2 sm:mb-3">Cerchi un gioco o una console?</h3>
              <p className="text-text-medium leading-relaxed mb-4 sm:mb-6">
                Videogiochi, console e accessori, sia perfettamente funzionanti sia per ricambi. Li mettiamo in vendita su
                Vinted ed eBay: lì trovi sempre i pezzi disponibili e puoi acquistare in sicurezza.
              </p>
              <a href="#dove-trovarci" className="inline-flex items-center gap-2 font-heading font-semibold text-sm tracking-wider text-neon-blue hover:opacity-80">
                DOVE TROVARCI <ArrowIcon />
              </a>
            </div>
            <div className="bg-retro-card rounded-2xl border border-retro-border p-5 sm:p-8 neon-box">
              <p className="font-heading font-semibold text-xs tracking-wider text-neon-purple mb-2">RITIRIAMO</p>
              <h3 className="font-heading font-semibold text-lg md:text-2xl text-text-dark tracking-wider mb-2 sm:mb-3">Hai giochi o console che non usi più?</h3>
              <p className="text-text-medium leading-relaxed mb-4 sm:mb-6">
                Compriamo videogiochi, console e accessori, sia perfettamente funzionanti sia per ricambi: PlayStation, PSP, Nintendo DS, Wii, Switch, Xbox e molto altro. Scrivici su Instagram a{" "}
                <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-neon-purple hover:underline">
                  {LINKS.instagramHandle}
                </a>{" "}
                con qualche foto per ricevere un&apos;offerta.
              </p>
              <a href="#vendi-a-noi" className="inline-flex items-center gap-2 font-heading font-semibold text-sm tracking-wider text-neon-purple hover:opacity-80">
                COME VENDERCI UN ARTICOLO <ArrowIcon />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Dove trovarci */}
      <section id="dove-trovarci" className="py-12 sm:py-16 px-4 bg-retro-darker scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-logo text-2xl md:text-3xl text-center mb-4 tracking-wider pl-[0.05em]">
            <span className="text-neon-blue">DOVE</span>{" "}
            <span className="text-neon-purple">TROVARCI</span>
          </h2>
          <p className="text-text-medium text-center max-w-2xl mx-auto mb-8 sm:mb-10 text-base sm:text-lg">
            Tutti i nostri articoli sono in vendita sulle piattaforme qui sotto.
          </p>
          <PlatformLinks />
        </div>
      </section>

      {/* Vendi a noi */}
      <section id="vendi-a-noi" className="py-12 sm:py-16 px-4 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-logo text-2xl md:text-3xl text-center mb-4 tracking-wider pl-[0.05em]">
            <span className="text-neon-blue">RITIRO</span>{" "}
            <span className="text-neon-purple">VIDEOGIOCHI E CONSOLE IN BLOCCO</span>
          </h2>
          <p className="text-text-medium text-center max-w-3xl mx-auto mb-8 sm:mb-12 text-base sm:text-lg leading-relaxed">
            Hai vecchi videogiochi e console a prendere polvere? Dagli nuova vita: tra i tuoi giochi potrebbe
            nascondersi qualche gemma rara, e potresti ritrovarti con un bel gruzzoletto che non ti aspettavi.
            RetroStation ritira lotti e collezioni, con un servizio rapido, diretto e senza lunghe attese.
          </p>

          <h3 className="font-heading font-semibold text-sm text-center text-text-medium tracking-wider mb-4 sm:mb-5">COSA RITIRIAMO</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-4 sm:mb-6">
            {ritiroCategorie.map((c) => (
              <div key={c.title} className="bg-retro-card rounded-2xl border border-retro-border p-4 sm:p-6 flex sm:block items-start gap-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 text-neon-blue/60 sm:mb-3">
                  <CategoryIcon name={c.icon} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-base sm:text-lg text-text-dark tracking-wider mb-1 sm:mb-2">{c.title}</h4>
                  <p className="text-text-medium text-sm sm:text-base leading-relaxed">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-text-medium text-center text-sm sm:text-base max-w-3xl mx-auto mb-10 sm:mb-12">
            <strong className="text-text-dark">E non solo:</strong> scrivici per altre console, giochi o accessori.
          </p>

          <h3 className="font-heading font-semibold text-sm text-center text-text-medium tracking-wider mb-4 sm:mb-5">COME FUNZIONA</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5 mb-8 sm:mb-10">
            {sellSteps.map((step) => (
              <div key={step.n} className="bg-retro-card rounded-2xl border border-retro-border p-4 sm:p-6">
                <span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 text-sm sm:text-base rounded-full bg-gradient-to-br from-neon-blue to-neon-purple font-heading font-semibold text-white mb-3 sm:mb-4">
                  {step.n}
                </span>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-text-dark tracking-wider mb-1 sm:mb-2">{step.title}</h3>
                <p className="text-text-medium text-sm sm:text-base leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <SellToUsButton
              label="SCRIVICI"
              colorClass="bg-gradient-to-r from-neon-blue to-neon-purple"
              className="w-full max-w-[280px] md:max-w-none md:w-[262px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
