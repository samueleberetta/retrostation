import { Typewriter } from "@/components/ui/typewriter";
import PlatformLinks from "@/components/PlatformLinks";
import SellToUsButton from "@/components/SellToUsButton";
import { ArrowIcon } from "@/components/icons";
import { LINKS } from "@/lib/links";

const categories = [
  "PlayStation",
  "Nintendo",
  "Xbox",
  "Altre console",
];

const sellSteps = [
  {
    n: "1",
    title: "Scrivici su Instagram",
    text: `Mandaci un DM a ${LINKS.instagramHandle} dicendoci cosa vuoi vendere: console, giochi, controller o accessori.`,
  },
  {
    n: "2",
    title: "Mandaci le foto",
    text: "Allega qualche foto e indica modello, condizioni e accessori inclusi.",
  },
  {
    n: "3",
    title: "Ti facciamo un'offerta",
    text: "Valutiamo l'articolo e ti rispondiamo con la nostra proposta.",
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
            Ritiriamo e vendiamo videogiochi, console e accessori usati, sia recenti che vecchi: dalla PS1 alla PS5, dal Game Boy alla Switch.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 mb-10 sm:mb-12">
            <div className="bg-retro-card rounded-2xl border border-retro-border p-5 sm:p-8 neon-box">
              <p className="font-heading font-semibold text-xs tracking-wider text-neon-blue mb-2">VENDIAMO</p>
              <h3 className="font-heading font-semibold text-lg md:text-2xl text-text-dark tracking-wider mb-2 sm:mb-3">Cerchi un gioco o una console?</h3>
              <p className="text-text-medium leading-relaxed mb-4 sm:mb-6">
                Videogiochi, console, controller e accessori usati, testati e funzionanti. Li mettiamo in vendita su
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
                Ritiriamo videogiochi, console, controller e accessori usati, recenti e vecchi: dai giochi PS4 e PS5 a quelli per PS1 e Game Boy. Scrivici su Instagram a{" "}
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

          <h3 className="font-heading font-semibold text-sm text-center text-text-medium tracking-wider mb-5">TRATTIAMO</h3>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {categories.map((name) => (
              <div
                key={name}
                className="retro-card group relative block bg-retro-card rounded-xl overflow-hidden border border-retro-border aspect-square"
              >
                <div className="absolute inset-0 p-3 pb-6 sm:p-5 text-neon-blue/30 group-hover:text-neon-blue/50 transition-colors duration-300">
                  <CategoryIcon name={name} />
                </div>
                <div className="absolute inset-0 flex items-end justify-center pb-2 sm:pb-3">
                  <p className="font-heading font-semibold text-[9px] sm:text-[10px] md:text-xs text-text-medium text-center bg-retro-dark/80 backdrop-blur-sm rounded-lg py-0.5 px-1 sm:py-1 sm:px-2 whitespace-nowrap group-hover:text-neon-blue transition-colors duration-300 tracking-wider">
                    {name}
                  </p>
                </div>
              </div>
            ))}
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
            Non vendiamo direttamente da questo sito: tutti i nostri articoli sono in vendita sulle piattaforme qui sotto.
          </p>
          <PlatformLinks />
        </div>
      </section>

      {/* Vendi a noi */}
      <section id="vendi-a-noi" className="py-12 sm:py-16 px-4 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-logo text-2xl md:text-3xl text-center mb-4 tracking-wider pl-[0.05em]">
            <span className="text-neon-blue">VUOI</span>{" "}
            <span className="text-neon-purple">VENDERCI QUALCOSA?</span>
          </h2>
          <p className="text-text-medium text-center max-w-2xl mx-auto mb-8 sm:mb-10 text-base sm:text-lg">
            Ritiriamo videogiochi, console, controller e accessori usati, sia recenti che vecchi. Il modo più veloce per proporceli è un messaggio su Instagram.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5 mb-8 sm:mb-10">
            {sellSteps.map((step) => (
              <div key={step.n} className="bg-retro-card rounded-2xl border border-retro-border p-4 sm:p-6">
                <span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 text-sm sm:text-base rounded-full bg-gradient-to-br from-neon-blue to-neon-purple font-heading font-semibold text-white mb-3 sm:mb-4">
                  {step.n}
                </span>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-text-dark tracking-wider mb-1 sm:mb-2">{step.title}</h3>
                <p className="text-text-medium leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <SellToUsButton
              label="SCRIVICI"
              colorClass="bg-gradient-to-r from-neon-blue to-neon-purple"
              className="w-full max-w-[280px] md:max-w-none md:w-[calc((100%-2.5rem)/3*0.8)]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
