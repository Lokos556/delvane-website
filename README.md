# Delvane AI marketing website

One bilingual landing page presents Delvane Business, the stay walkthrough, the owner view, and the demo request. Hungarian is the first-visit language. The language choice stays in the browser. The old Platform, How it works, and For owners URLs redirect to their sections.

## Preview

From the repository root run:

    python -m http.server 8000

Open http://localhost:8000/. This serves the site and its interactive examples. Email delivery uses a server function, which the static Python server does not run.

## Demo request delivery

Deploy the repository as a Cloudflare Pages project with Pages Functions enabled. The browser posts to `/api/demo-request`, which sends the confirmed request to `hello@delvane.app` with the visitor's email as Reply-To.

Set these values in the Pages project's **Settings → Variables and Secrets** before deploying:

| Setting | Value |
| --- | --- |
| `RESEND_API_KEY` | A Resend sending API key stored as an encrypted secret |
| `DEMO_FROM` | A sender address on a verified Resend domain, such as `Delvane <demo@notify.delvane.app>` after verifying the domain |

The form reports success after the email API accepts the request. If delivery fails, the form keeps the visitor's draft available for retry.

References: [Pages Functions and secrets](https://developers.cloudflare.com/pages/functions/bindings/#secrets) · [Resend Email API](https://resend.com/docs/api-reference/emails/send-email).

## Editing

- `assets/copy.js` and `assets/stories.js` contain both languages and the example product records.
- `assets/site.js` runs navigation and the product walkthroughs. `assets/demo.js` handles the bilingual form.
- `assets/site.css` defines the layout, animation, and reduced-motion behavior.
- Run `node build.cjs` after editing the assets or templates to regenerate the landing page and compatibility redirects.
- Regenerate the architectural cutaway with `python assets/render-apartment.py` after geometry changes.
