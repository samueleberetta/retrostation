# RetroStation 00's

Sito vetrina di RetroStation: **compriamo e vendiamo** console, giochi e accessori retro.
Next.js 14 + Tailwind, nessun backend.

🌐 **Produzione**: <https://www.retrostation00s.it>
🧾 **P.IVA**: 04273720138

Il sito non vende direttamente: rimanda alle piattaforme dove si trovano gli articoli.

| Canale | Link |
|---|---|
| Vinted | <https://www.vinted.it/member/3147788848-retrostation00> |
| eBay | <https://ebay.io/m/ymBGd8> |
| Instagram | [@retrostation00s](https://www.instagram.com/retrostation00s/) (anche per chi vuole venderci un articolo) |

Tutti i link stanno in un solo file: `src/lib/links.ts`.

## Pagine

| Path | Contenuto |
|---|---|
| `/` | Hero "compriamo e vendiamo", cosa facciamo, **dove trovarci** (`#dove-trovarci`, bottoni Vinted/eBay/Instagram), **vendi a noi** (`#vendi-a-noi`, DM Instagram con messaggio precompilato) |
| `/chi-siamo` | Chi siamo |
| `/contatti` | Instagram, email, zona, P.IVA + dove trovarci |
| `/privacy-policy`, `/cookie-policy`, `/termini-e-condizioni` | Pagine legali |

Le vecchie pagine dell'e-commerce (`/catalogo`, `/prodotto/*`, `/carrello`, `/checkout`, `/ordine-confermato`, `/admin/*`)
sono state rimosse e reindirizzano alla home (vedi `next.config.mjs`).

## Sviluppo

```bash
npm install
npm run dev         # dev server su :3000
npm run build       # build di produzione
npm run lint        # ESLint
```

Non servono variabili d'ambiente.

## Deploy

Il progetto è collegato a Vercel: ogni push su `claude/ecommerce-gift-shop-dvoS6` pubblica in produzione.
Le vecchie variabili d'ambiente (Supabase, PayPal, Resend, `AUTH_TOKEN_SECRET`) non sono più usate e si possono
rimuovere da Vercel.
