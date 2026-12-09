import Link from "next/link";
import { LINKS } from "@/lib/links";
import { EbayMonoLogo, InstagramIcon, MailIcon, VintedLogo } from "./icons";

const linkClass = "text-text-medium hover:text-neon-blue transition-colors";

export default function Footer() {
  return (
    <footer className="px-4 bg-retro-darker border-t border-retro-border text-white">
      <div className="max-w-6xl mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-logo text-lg sm:text-xl mb-4">
              <span className="text-neon-blue">RETRO</span>
              <span className="text-neon-purple">STATION</span>
            </h3>
            <p className="text-text-medium text-sm leading-relaxed">
              Compriamo e vendiamo videogiochi, console e accessori, funzionanti e per ricambi. Rivivi la tua infanzia, ovunque.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-neon-blue mb-4">Il sito</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/chi-siamo" className={linkClass}>Chi siamo</Link></li>
              <li><Link href="/#dove-trovarci" className={linkClass}>Dove trovarci</Link></li>
              <li><Link href="/#vendi-a-noi" className={linkClass}>Vendi a noi</Link></li>
              <li><Link href="/contatti" className={linkClass}>Contatti</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-neon-blue mb-4">Trovaci su</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={LINKS.vinted} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${linkClass}`}>
                  <VintedLogo className="w-4 h-4" /> Vinted
                </a>
              </li>
              <li>
                <a href={LINKS.ebay} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${linkClass}`}>
                  <EbayMonoLogo className="h-5 w-auto" />
                </a>
              </li>
              <li>
                <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${linkClass}`}>
                  <InstagramIcon className="w-4 h-4" /> {LINKS.instagramHandle}
                </a>
              </li>
              <li>
                <a href={`mailto:${LINKS.email}`} className={`inline-flex items-center gap-2 ${linkClass}`}>
                  <MailIcon className="w-4 h-4" /> {LINKS.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-neon-blue mb-4">Legale</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link></li>
              <li><Link href="/termini-e-condizioni" className={linkClass}>Termini e Condizioni</Link></li>
              <li><Link href="/cookie-policy" className={linkClass}>Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-retro-border mt-8 pt-8 text-center text-sm text-text-medium space-y-1">
          <p>&copy; {new Date().getFullYear()} RetroStation 00&apos;s. Tutti i diritti riservati.</p>
          <p>P.IVA 04273720138</p>
        </div>
      </div>
    </footer>
  );
}
