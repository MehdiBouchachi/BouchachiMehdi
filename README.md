# Bouchachi Mohamed Mehdi, portfolio

Next.js 15, React 19, TypeScript and plain CSS. GSAP draws the process diagram on the homepage.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run lint
npx tsc --noEmit     # types
```

## Change the content

| To change | Edit |
| --- | --- |
| Name, email, GitHub, CV, availability, navigation | `lib/site.ts` |
| A project or case study | `content/projects/` |
| Services, process, certificates, expertise | the matching file in `content/` |
| Pictures | `public/work/`, `public/media/` |

Set `availability` in `lib/site.ts` to show it on the site. It is `null`, so nothing is shown.

## Deploy

The site needs a Node.js host such as Vercel, or a server running `npm start`. Static-only hosting no longer
works, because the contact endpoint and the redirects run on the server.

On Vercel, use the default Next.js settings. Remove any custom output directory left from the previous version.

Optional settings are described in `.env.example`.

## More

- `docs/ARCHITECTURE.md`: structure, decisions, contact form, deployment
