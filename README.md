# Portfolio

Static site (HTML, CSS, JavaScript, no build step) plus one Netlify serverless function for the contact form.

## Run locally
```
npm i -g netlify-cli
netlify dev
```
Open the printed URL. The form needs the env vars below; copy them into a local `.env` file (it is git-ignored).

## Update your content (all in `config.js`)
- **Name and role:** `name`, `role`.
- **Social links and email:** `github`, `linkedin`, `email`. Empty values are hidden.
- **Resume:** copy your PDF into this folder as `resume.pdf` and set `resumeUrl: "/resume.pdf"`. The button stays hidden until you do.
- **Project links:** fill `github` / `demo` / `paper` under `projects`. Empty buttons are hidden.
- **Skills:** the `SKILLS` object at the top of `app.js`.
- **Project text, case study, journey:** edit `index.html`. Check the Nova AI case study and architecture against what you actually built and correct anything that differs.
- **Status tags:** change `In Progress` in `index.html` once a project is finished.

## Contact form setup
1. Create a free account at resend.com and an API key.
2. In Netlify: Site settings > Environment variables, add:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` (where messages arrive)
   - `CONTACT_FROM_EMAIL` (e.g. `Portfolio <onboarding@resend.dev>` for testing, or an address on a domain you verified in Resend)
3. Redeploy. Until these are set, the form shows an honest "not configured" error instead of pretending to send.

## Push to GitHub
```
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## Deploy (Netlify)
1. app.netlify.com > Add new site > Import from GitHub > pick the repo. Build command: empty. Publish directory: `.`
2. Add the env vars above, then trigger a deploy. You get a public `https://<name>.netlify.app` URL.
3. Every `git push` to `main` redeploys automatically.

## Post-deploy checklist
Click every nav link and project button, download the resume, send a test message, and open the site on your phone. Optionally add a 1200x630 `og.png` and an `og:image` meta tag for link previews.
