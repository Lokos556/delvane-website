# Delvane marketing website

Five destinations cover the stay walkthrough, the app, daily operations, the owner view and a demo request. Each has a Hungarian and an English URL. The homepage follows room 04 through twelve time-stamped sections in the document, with one centred device. Its screen scrolls vertically alongside the journal. The annotated examples cover reservations, messages, repairs, cleaning and shift handover. The app page retains the detailed walkthrough, field guide and credited Historic American Buildings Survey photograph of Fallingwater. All property records shown are illustrative.

## Preview

Run `node build.cjs` followed by `node preview.cjs`. Open `http://127.0.0.1:4819/`. For a phone on the same Wi-Fi, run `node preview.cjs --lan` and use the printed local network address. The preview only serves the published pages and their assets. Its demo endpoint acknowledges a local test without sending mail.

## Demo request delivery

Deploy the repository as a Cloudflare Pages project with Pages Functions enabled. The browser posts to `/api/demo-request`, which sends the confirmed request to `hello@delvane.app` with the visitor's email as Reply-To.

Set these values in the Pages project's **Settings → Variables and Secrets** before deploying:

| Setting | Value |
| --- | --- |
| `RESEND_API_KEY` | A Resend sending API key stored as an encrypted secret |
| `DEMO_FROM` | A sender address on a verified Resend domain, such as `Delvane <demo@notify.delvane.app>` after verifying the domain |

Only the canonical https://delvane.app/api/demo-request endpoint can deliver mail. Preview deployments cannot send. The Cloudflare zone rate limit blocks bursts above five requests per IP in ten seconds for ten seconds on that exact path. The function also admits up to eight concurrent requests per isolate, independent of other isolates. Identical outgoing emails share a Resend idempotency key for 24 hours.

To pause delivery, set DEMO_PAUSED to 1 in the Pages production variables and redeploy. Remove it and redeploy to resume. For an immediate stop without a build, use a temporary Cloudflare custom Block rule matching the delvane.app hostname and exact /api/demo-request path. Disable that rule to resume. This leaves the rest of the website online.

The form reports success after the email API accepts the request. If delivery fails, the form keeps the visitor's draft available for retry.

References: [Pages Functions and secrets](https://developers.cloudflare.com/pages/functions/bindings/#secrets) · [Resend Email API](https://resend.com/docs/api-reference/emails/send-email).

## Editing and review

`assets/edition.cjs` renders the two languages. `assets/edition.css` defines the visual system, the five button families and the reduced-motion layout. `assets/edition-boot.js`, `assets/edition.js` and `assets/facade.js` handle the opening, the phone walkthrough, the drawing view, the owner chart and the form. Fonts, Anime.js and Apache ECharts are served locally. Run `node build.cjs` to regenerate and validate all ten documents. Apache ECharts loads on the owner page only.

The build checks independent destinations, distinct primary headings and the five button families. The visual checks in AGENTS.md additionally require desktop and phone renders and interaction testing. The homepage template, responsive device and scroll interactions live in `assets/stay-tour.cjs`, `assets/stay-tour.css` and `assets/stay-tour.js`. The native app and the production hosting configuration are separate from this marketing preview.
