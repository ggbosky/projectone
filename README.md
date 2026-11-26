# Project Two — web

Moderní prezentační web týmu Project Two (Next.js 16, Tailwind CSS 4, Framer Motion, Lenis).

## Spuštění

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Kde co upravit

- `lib/dictionary.ts` – všechny texty v CZ a EN (služby, projekty, ceník, FAQ…)
- `lib/site.ts` – e-mail, Instagram, údaje provozovatele, cesty k právním stránkám
- `public/work/`, `public/reviews/`, `public/hero/` – screenshoty projektů, fotky klientů a náhledy do telefonů v úvodu
- `public/og.png` – obrázek pro sdílení odkazu na sociálních sítích
- `public/_headers` – bezpečnostní HTTP hlavičky (Cloudflare Pages)
- `app/globals.css` – barvy (akcent `--ember`) a fonty

## Nasazení (Cloudflare Pages + projectwo.com)

Cloudflare Pages při každém pushi do větve `claude/hopeful-rubin-pikiay` web sestaví (`npm run build`, výstup `out`, `NODE_VERSION=22`) a nasadí na projectwo.com. DNS domény spravuje Cloudflare.

## Kontaktní formulář

Odesílá se přes [FormSubmit](https://formsubmit.co) na adresu z `lib/site.ts` (`projectwo@seznam.cz`).
Po prvním odeslání z webu přijde na tuto adresu potvrzovací e-mail od FormSubmit — je potřeba ho jednou potvrdit, pak už poptávky chodí rovnou.
