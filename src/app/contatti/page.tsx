import PlatformLinks from "@/components/PlatformLinks";
import SellToUsButton from "@/components/SellToUsButton";
import { InstagramIcon, MailIcon } from "@/components/icons";
import { LINKS } from "@/lib/links";

export const metadata = { title: "Contatti — RetroStation 00's" };

export default function ContattiPage() {
  return (
    <>
      <section className="relative py-10 sm:py-16 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/10 to-retro-dark" />
        <div className="relative z-10">
          <h1 className="font-logo text-3xl sm:text-4xl md:text-5xl tracking-wider pl-[0.05em] mb-4">
            <span className="text-neon-blue">CONTATTI</span>
          </h1>
          <p className="text-text-medium text-base sm:text-lg max-w-xl mx-auto">
            Vuoi venderci un articolo o hai una domanda? Il modo più veloce è scriverci su Instagram.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
          <div className="bg-retro-card rounded-2xl border border-retro-border p-5 sm:p-8 neon-box flex flex-col">
            <span className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 text-white mb-4">
              <InstagramIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>
            <h2 className="font-heading font-semibold text-lg sm:text-xl text-text-dark tracking-wider mb-2">VUOI VENDERCI QUALCOSA?</h2>
            <p className="text-text-medium leading-relaxed mb-4 sm:mb-6 flex-1">
              Mandaci un DM su Instagram a{" "}
              <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-neon-purple hover:underline">
                {LINKS.instagramHandle}
              </a>{" "}
              con foto, modello e condizioni dell&apos;articolo: ti rispondiamo con un&apos;offerta.
            </p>
            <SellToUsButton />
          </div>

          <div className="bg-retro-card rounded-2xl border border-retro-border p-5 sm:p-8 flex flex-col">
            <span className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple text-white mb-4">
              <MailIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>
            <h2 className="font-heading font-semibold text-lg sm:text-xl text-text-dark tracking-wider mb-3 sm:mb-4">RECAPITI</h2>
            <dl className="space-y-3 sm:space-y-4 text-text-medium">
              <div>
                <dt className="font-semibold text-text-dark">Instagram</dt>
                <dd>
                  <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-neon-blue transition-colors">
                    {LINKS.instagramHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-text-dark">Email</dt>
                <dd>
                  <a href={`mailto:${LINKS.email}`} className="hover:text-neon-blue transition-colors">
                    {LINKS.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-text-dark">Zona</dt>
                <dd>Inverigo (CO)</dd>
              </div>
              <div>
                <dt className="font-semibold text-text-dark">Ritiro di persona</dt>
                <dd>In Brianza (altrimenti spedizione)</dd>
              </div>
              <div>
                <dt className="font-semibold text-text-dark">P.IVA</dt>
                <dd>04273720138</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 px-4 bg-retro-darker">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-logo text-2xl md:text-3xl text-center mb-8 tracking-wider pl-[0.05em]">
            <span className="text-neon-blue">DOVE</span>{" "}
            <span className="text-neon-purple">TROVARCI</span>
          </h2>
          <PlatformLinks />
        </div>
      </section>
    </>
  );
}
