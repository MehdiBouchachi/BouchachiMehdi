# Architecture

## Structure

| Folder | Holds |
| --- | --- |
| `app/` | Routes, metadata, sitemap, robots, share images, `api/inquiry` |
| `content/` | All project, service and recognition text as typed data. No markup |
| `components/` | Presentation. It receives content and does not own it |
| `lib/` | Site identity, metadata, inquiry validation, email delivery |
| `styles/` | Tokens first, then one file per area |
| `legacy/` | Components and CSS of the previous version. Not built, not imported |

Pages are generated at build time. Only `POST /api/inquiry/` runs per request.

## Add a project

1. Create or extend a file in `content/projects/`, following the `Project` type in `content/types.ts`.
2. Add it to the list in `content/projects/index.ts`. The order there is the order on the work page.
3. Put its pictures in `public/work/` and give their real width, height and alternative text.

The work page, case study, sitemap and share image follow. TypeScript rejects an unknown status or category.
A case study is a list of sections, each made of blocks (text, diagram, decisions, results and others), so
projects can differ in structure without separate page code.

## Decisions

| Decision | Reason | Cost |
| --- | --- | --- |
| Static export removed | Server validation, redirects, headers and image optimisation need a server | Static-only hosting no longer works |
| Content in TypeScript files | Reviewed with the code, checked at build, no service to run | Editing text requires a deployment |
| Plain CSS with tokens | One theme switch, no extra dependency | Naming discipline is manual |
| Content visible before JavaScript | Text never waits for an animation | Motion is limited to movement and drawing |
| Native `<dialog>` for menu and pictures | The browser handles focus and Escape | None noticed |
| GSAP loaded on first use | Only the process diagram needs it | First stage change waits for a small download |
| PostCSS pinned through `overrides` | Next 15 includes a version with published advisories | Remove it when Next is upgraded |

## Contact form

`lib/inquiry.ts` holds the validation used by both the browser and the server.

| Settings | Behaviour |
| --- | --- |
| None (current) | The form writes the message and opens the visitor's email application |
| `RESEND_API_KEY` and `INQUIRY_FROM` | The server sends the email through Resend |

`INQUIRY_FROM` must use a domain verified in Resend. The mode is chosen at build time, so redeploy after
changing either setting.

The endpoint checks the origin, content type and size, rejects a filled hidden field or an instant submission,
and allows four messages per address in ten minutes. That limit is kept in memory by each server instance: it
slows a simple script, not a distributed one. Success is shown only after the provider accepts the email.
Messages are not stored or logged.

## Addresses

- `/resume/` leads to the PDF in `public/resume/`.
- `/work/wild-oasis/` leads to `/work/`; that project is no longer presented.
- Every other published address is unchanged.
