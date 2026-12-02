# Content Management (Keystatic)

All website content lives in the [`content/`](content/) folder as JSON and Markdoc files. The site has no database: an admin edits content in the panel at **`/keystatic`**, Keystatic commits the change to this GitHub repo, and Vercel redeploys the site automatically (about 1–2 minutes).

```
Admin → yoursite.com/keystatic → signs in with GitHub → edits a form → Save
      → commit to main on GitHub → Vercel rebuilds → change is live
```

Only GitHub users with **write access to this repository** can sign in and save.

## What is editable

| Admin section             | File                         | Used on                                  |
| ------------------------- | ---------------------------- | ---------------------------------------- |
| Site Settings & Contact   | `content/settings.json`      | Footer, Contact page, WhatsApp, 80G note |
| Page Headers              | `content/page-headers.json`  | Banner on each inner page                |
| FAQ                       | `content/faq.json`           | Home, Contact                            |
| Home Page                 | `content/home.json`          | Slides, core values, video, CTA          |
| About & Mission           | `content/about.json`         | About, Our Mission, impact stats         |
| Team & Testimonials       | `content/team.json`          | About, Our Team                          |
| Documents                 | `content/documents.json`     | About → Documents (PDF uploads)          |
| Donation & Bank Details   | `content/donation.json`      | Donate page, UPI QR                      |
| Programs                  | `content/programs.json`      | Programs pages, menu, donation form      |
| Live Causes               | `content/live-causes.json`   | Home, Live Causes                        |
| Gallery                   | `content/gallery.json`       | Gallery                                  |
| Blog Posts                | `content/blog/*.mdoc`        | Blog list and post pages                 |

Uploaded images go to `public/images/<section>/` and PDFs go to `public/documents/`.

The programs menu in the header is built from the Programs list. Programs set to **Coming soon** appear under "Upcoming Programs".

The home page video is a URL field, not an upload, because large video files shouldn't go through Git. Put the file in `public/videos/` or use a direct `.mp4` link.

## Local editing

```bash
npm run dev
# open http://localhost:3000/keystatic
```

In development the panel edits the files on disk directly. Commit and push them as usual.

## One-time production setup (GitHub mode)

1. Create the Keystatic GitHub App by running locally in GitHub mode:
   ```bash
   NEXT_PUBLIC_KEYSTATIC_STORAGE=github npm run dev
   ```
   Open `http://localhost:3000/keystatic`, follow **Create GitHub App**, and install the app on the `Pradeep-Pharthyal/kalyan-dhara-trust` repo. This writes these variables to `.env`:
   ```
   KEYSTATIC_GITHUB_CLIENT_ID=
   KEYSTATIC_GITHUB_CLIENT_SECRET=
   KEYSTATIC_SECRET=
   NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG=
   ```
2. Add the same four variables in **Vercel → Project → Settings → Environment Variables**, then redeploy.
3. In the GitHub App settings (GitHub → Settings → Developer settings → GitHub Apps → your app), add the production callback URL:
   `https://<your-domain>/api/keystatic/github/oauth/callback`
4. Give each admin write access to the GitHub repo. They can then sign in at `https://<your-domain>/keystatic`.

If the variables are missing, the public site still builds and works. Only `/keystatic` sign-in fails.
