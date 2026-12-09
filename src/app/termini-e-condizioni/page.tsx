import { LINKS } from "@/lib/links";

export const metadata = { title: "Termini e Condizioni — RetroStation 00's" };

export default function TerminiCondizioniPage() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-heading font-semibold text-3xl text-neon-blue mb-8 tracking-wider">TERMINI E CONDIZIONI</h1>
      <p className="text-sm text-text-medium mb-8">Ultimo aggiornamento: Dicembre 2026</p>

      <div className="prose prose-sm max-w-none text-text-dark space-y-6">
        <h2 className="font-heading font-semibold text-xl mt-8 mb-3 text-neon-purple tracking-wider">1. Informazioni Generali</h2>
        <p className="text-text-medium leading-relaxed">
          Il sito <strong className="text-neon-blue">retrostation00s.it</strong> è gestito da <strong className="text-neon-blue">RetroStation</strong>,
          Inverigo (CO), P.IVA 04273720138. Email: <a href={`mailto:${LINKS.email}`} className="text-neon-blue">{LINKS.email}</a>.
        </p>

        <h2 className="font-heading font-semibold text-xl mt-8 mb-3 text-neon-purple tracking-wider">2. Natura del Sito</h2>
        <p className="text-text-medium leading-relaxed">
          Questo è un sito vetrina: presenta la nostra attività di compravendita di console, giochi e accessori retro
          e i canali dove trovarci. Sul sito non è possibile acquistare né effettuare pagamenti.
        </p>

        <h2 className="font-heading font-semibold text-xl mt-8 mb-3 text-neon-purple tracking-wider">3. Acquisti dei Nostri Articoli</h2>
        <p className="text-text-medium leading-relaxed">
          I nostri articoli sono in vendita su piattaforme di terzi, in particolare{" "}
          <a href={LINKS.vinted} target="_blank" rel="noopener noreferrer" className="text-neon-blue">Vinted</a> ed{" "}
          <a href={LINKS.ebay} target="_blank" rel="noopener noreferrer" className="text-neon-blue">eBay</a>.
          Ogni acquisto, pagamento, spedizione, reso e garanzia è regolato dalle condizioni della piattaforma usata
          e dalla normativa applicabile.
        </p>

        <h2 className="font-heading font-semibold text-xl mt-8 mb-3 text-neon-purple tracking-wider">4. Vendita dei Tuoi Articoli a RetroStation</h2>
        <p className="text-text-medium leading-relaxed">
          Se vuoi venderci un articolo puoi contattarci su Instagram ({LINKS.instagramHandle}) o via email.
          Le nostre valutazioni non sono vincolanti finché non ci accordiamo sui dettagli della compravendita.
        </p>

        <h2 className="font-heading font-semibold text-xl mt-8 mb-3 text-neon-purple tracking-wider">5. Link Esterni</h2>
        <p className="text-text-medium leading-relaxed">
          Il sito contiene link a siti di terzi (Vinted, eBay, Instagram). Non siamo responsabili dei loro contenuti
          e delle loro condizioni d&apos;uso.
        </p>

        <h2 className="font-heading font-semibold text-xl mt-8 mb-3 text-neon-purple tracking-wider">6. Legge Applicabile</h2>
        <p className="text-text-medium leading-relaxed">
          Legge italiana. Foro del consumatore se residente in Italia.
        </p>
      </div>
    </section>
  );
}
