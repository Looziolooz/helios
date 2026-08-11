# ASSETS — solar-pannel

Registro degli asset visivi del progetto. Regola di repo: nessun asset
referenziato da URL esterno, tutto in `public/` o generato a runtime.

## Asset attivi

| Asset | Sorgente | Prompt / parametri | Data | Licenza |
|---|---|---|---|---|
| `public/hero/giorno.webp` (155 KB) | **Canva MCP** `generate-design` → `export-design`, poi ottimizzata da `scripts/build-hero-assets.py` | *"Cinematic wide photographic background for a premium solar energy website hero. Aerial golden-hour view of a modern Italian countryside villa with terracotta roof covered in dark monocrystalline solar panels. Rolling Tuscan hills and cypress trees, warm low sun flaring across the panel surfaces… composition must leave the left third and the bottom third visually calm so white headline text remains readable"* | 2026-08-10 | Generata per il progetto |
| `public/hero/notte.webp` (48 KB) | **Derivata dalla stessa foto** — `scripts/build-hero-assets.py` | Nessun prompt: trasformazione deterministica. Curve per canale (rosso giù, blu resiste), saturazione −45%, velo notturno, campo stellare a bassa discrepanza, bagliore lunare | 2026-08-10 | Generata per il progetto |
| Effetti hero (pulviscolo, raggio volumetrico, vignetta) | **Generati a runtime** — `src/components/HeroFx.tsx`, canvas 2D | Nessun asset: tutto funzione del parametro `t` (0 = giorno, 1 = notte) animato da GSAP | 2026-08-10 | Codice del progetto |
| Blob morphing "come funziona" | **Generato a runtime** — `src/components/Steps.tsx`, path SVG da 4 raggi | Il path è costruito da parametri, GSAP anima i raggi | 2026-08-10 | Codice del progetto |
| Icone | `lucide-react` | — | 2026-08-10 | ISC / MIT |
| OG image 1200×630 (`/it/opengraph-image`, `/en/opengraph-image`) | **Generata a runtime** — `src/app/[lang]/opengraph-image.tsx`, `next/og` | Nessun asset: composizione da palette e dizionario (claim dell'hero + stats) | 2026-08-11 | Codice del progetto |
| Font Outfit | `next/font/google`, self-hosted al build | — | 2026-08-10 | SIL Open Font License |

**Peso hero: 203 KB** per due immagini 2400×1350, contro i **7,8 MB** delle due del prompt.

## Ritratti delle persone — 4 volti generati

> **Questo progetto è una demo.** I quattro volti sono generati e i nomi
> (Marco Ferretti, Giulia Ronchi, Andrea Sartori, Elena Vitali) sono inventati.
> In una demo va bene: nessuno li spaccia per dipendenti reali.
>
> ⚠️ **Se questo diventa il sito di un cliente vero**, vanno sostituiti con
> foto e nomi reali prima di andare online — presentare volti AI come
> dipendenti di un'azienda esistente è una dichiarazione falsa, e per un
> installatore che vende fiducia è un rischio commerciale prima che legale.
> Procedura: foto in `assets-src/team/`, poi
> `python scripts/build-team-assets.py`, poi nomi e bio in
> `src/components/Team.tsx` e `src/components/SopralluogoCarousel.tsx`.

| Asset | Uso | Peso |
|---|---|---|
| `public/team/0{1..4}.webp` | sfondo full-bleed sezione team | 21–31 KB |
| `public/team/0{1..4}-av.webp` | miniatura circolare 256px | 3–4 KB |
| `public/team/0{1..4}-card.webp` | card verticale 0.6:1 del carousel | 11–18 KB |

Generati con **Canva MCP** (ritratti studio su fondale grigio caldo:
progettista, responsabile pratiche, capo installatore, consulente energia),
poi tagliati e ottimizzati da `scripts/build-team-assets.py`.

### Due sezioni, due prompt della collection

**Sezione team** — struttura dal prompt *"Kollektiva"*: ritratti full-bleed,
crossfade 700ms, selettore ad avatar col punto attivo, meta footer.

**Carousel "chi viene da te"** (`src/components/SopralluogoCarousel.tsx`,
in `/come-funziona`) — meccanica dal prompt *"TOONHUB"* (id collection:
`3d-collectible-hero`): quattro elementi che ruotano fra i ruoli center /
left / right / back con blur e opacità incrociati in 650ms mentre il colore
di fondo cambia (qui: tinta per persona lavata su `--bg-elev` con
`color-mix`, così segue il tema chiaro/scuro). Al posto delle figurine da
collezione ci sono le persone che vengono a fare il sopralluogo.

In **entrambi** i prompt gli asset originali stavano su server di terzi —
Kollektiva sullo stesso bucket cloudfront già scartato per l'hero, TOONHUB su
un sito Figma. Nessuno dei due è stato usato.

⚠️ **Nota di calibrazione:** nel prompt TOONHUB gli elementi erano ritagli con
trasparenza, quindi `scale 1.68` restava leggero e la sovrapposizione col testo
leggeva come profondità. Qui sono card fotografiche piene: alla stessa scala
riempivano lo schermo e collidevano col testo. Le misure sono state rifatte in
altezza percentuale, senza `scale`.

### Perché la notte è derivata e non generata a parte

Il primo tentativo ha generato una seconda foto notturna con Canva. Scartata per
due motivi: aveva **cuciture di compositing visibili** e un rettangolo bianco
in basso a destra, ma soprattutto era **una scena diversa**. Un toggle
giorno/notte deve mostrare *lo stesso posto in due momenti* — con due foto
diverse non è un morph, è uno scambio, e l'occhio se ne accorge subito.

Rigenerare dopo aver cambiato la sorgente:
```bash
python scripts/build-hero-assets.py
```
Sorgente in `assets-src/hero-source.jpg`. La trasformazione è deterministica:
stesso input, stesso output, diff pulito.

## Asset rimossi

| Asset | Peso | Perché |
|---|---|---|
| `public/images/hero-dark.jpg` | 4,0 MB | Proveniva dal prompt MotionSites "Solar Energy Hero", che a sua volta li scaricava da un bucket Cloudflare R2 di terzi |
| `public/images/hero-light.jpg` | 3,8 MB | Idem |

Spostati in `_assets-originali/` (gitignorata) invece di essere cancellati:
erano untracked, quindi la cancellazione sarebbe stata irreversibile.
**Non vanno in produzione.** Sono asset di terzi e pesavano 7,8 MB su una
pagina che ora ne carica 3 KB.

## Da dove viene il design

Struttura e concetto derivano dal prompt `solar-energy-hero` della
[MotionSites Collection](../../motionsites-prompts/) (MIT), consultato via
`/motion-prompt`. Le animazioni di scroll riprendono il pattern del prompt
`scroll-landing` (reveal parola-per-parola con rotazione + blur in scrub).

Secondo la regola di repo — vedi [`../CLAUDE.md`](../CLAUDE.md) — dai prompt si
riusano **struttura, meccanica di animazione e livello del risultato finale**.
Immagini, video, nomi di brand e copy **non si riusano mai**: qui la parte
visiva è stata rifatta da zero come scena generata.

## Se in futuro servono immagini raster

1. Generarle (Canva MCP → `generate-design` / `export-design`), mai scaricarle da CDN di terzi
2. Salvarle in `public/`, formato WebP o AVIF, sotto i 250 KB per il full-bleed
3. Servirle con `next/image`
4. Aggiungere la riga in questa tabella con sorgente, prompt, data e licenza
