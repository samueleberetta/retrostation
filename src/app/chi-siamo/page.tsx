import Link from "next/link";

export const metadata = { title: "Chi siamo — RetroStation 00's" };

export default function ChiSiamoPage() {
  return (
    <>
      <section className="relative py-10 sm:py-16 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/10 to-retro-dark" />
        <div className="relative z-10">
          <h1 className="font-logo text-3xl sm:text-4xl md:text-5xl tracking-wider pl-[0.05em] mb-4">
            <span className="text-neon-blue">CHI</span>{" "}
            <span className="text-neon-purple">SIAMO</span>
          </h1>
          <p className="text-text-medium text-base sm:text-lg max-w-xl mx-auto">
            Ritiriamo e vendiamo videogiochi e console usati, recenti e vecchi.
          </p>
        </div>
      </section>

      <section className="pt-4 pb-12 sm:py-16 px-4">
        <div className="max-w-3xl mx-auto space-y-5 sm:space-y-6 text-text-medium leading-relaxed text-base sm:text-lg">
          <p>
            <strong className="text-neon-blue">RetroStation</strong> nasce dalla
            nostalgia per le console che ci hanno fatto crescere. PS1, PS2,
            Nintendo 64, Game Boy, Wii: ogni pezzo che passa da noi è un pezzo di
            storia dei videogiochi.
          </p>
          <p>
            <strong className="text-text-dark">Ritiriamo</strong> videogiochi, console,
            controller e accessori usati da chi non li usa più, e{" "}
            <strong className="text-text-dark">li rivendiamo</strong> a chi vuole
            tornare a giocarci. I nostri articoli in vendita li trovi su Vinted ed
            eBay; per venderci qualcosa basta scriverci su Instagram.
          </p>
          <p>
            Non solo vecchie glorie: ritiriamo anche giochi e console recenti,
            come quelli per PS4, PS5, Switch e Xbox.
          </p>
          <p>
            Ogni console passa attraverso i nostri test: pulizia, verifica
            hardware, sostituzione dei componenti usurati. Vendiamo solo roba che
            funziona. Se non funziona, la ripariamo o non la vendiamo.
          </p>
          <p>
            Non siamo solo un negozio. Organizziamo serate retrogaming nei bar
            di Milano, dove puoi sfidare gli amici a Tekken, Mario Kart o
            GoldenEye davanti a una birra. Crediamo che il gaming migliore sia
            quello condiviso, faccia a faccia, con un controller in mano.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link
              href="/#dove-trovarci"
              className="inline-flex justify-center rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white px-5 py-2.5 sm:px-6 sm:py-3 font-heading font-semibold text-sm tracking-wider hover:opacity-90 transition-opacity"
            >
              DOVE TROVARCI
            </Link>
            <Link
              href="/#vendi-a-noi"
              className="inline-flex justify-center rounded-lg border border-neon-purple/60 text-neon-purple px-5 py-2.5 sm:px-6 sm:py-3 font-heading font-semibold text-sm tracking-wider hover:bg-neon-purple/10 transition-colors"
            >
              VENDI I TUOI GIOCHI
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
