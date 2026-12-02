# Project Overview

## 1. Overall Architecture and Tech Stack

- Framework: **Next.js 16** (App Router)
- UI: **React 19.2**
- Styling: **Tailwind CSS v4**, with utility classes and custom global CSS
- Theme management: **next-themes** via a custom `ThemeProvider`
- Icons: **lucide-react**
- Animation / interactions: **framer-motion**, **react-resizable-panels**, **react-day-picker**
- Forms: **react-hook-form** and **Zod** for client-side validation patterns
- Email sending: **nodemailer** via server-side API routes
- QR code generation: **qrcode**
- Payment integration: **Razorpay** client SDK plus manual GPay donation flow

This is primarily a static/reactive content website with a small server-side API layer for email and donation notifications.

## 2. Folder / File Structure

### Top-level
- `app/`
  - `layout.tsx` — application root layout, imports fonts, global CSS, header/footer
  - `page.tsx` — homepage content and sections
  - `RootLayoutClient.tsx` — client wrapper providing theme provider, header, floating icons, analytics
  - `globals.css` — global Tailwind styles and design tokens
  - `not-found.tsx` — custom 404 page
  - `about/page.tsx` — about landing page with mission, team, testimonials, and program highlights
  - `about/our-mission/page.tsx` — mission detail page
  - `about/our-team/page.tsx` — team profile page
  - `about/documents/page.tsx` — document/resources page
  - `programs/page.tsx` — programs listing page
  - `programs/[id]/page.tsx` — dynamic program detail page
  - `blog/page.tsx` — blog listing page (no detail route implementation exists)
  - `gallery/page.tsx` — gallery page with image albums and modal lightbox
  - `live-causes/page.tsx` — urgent cause listing page

- `components/`
  - `header.tsx` — primary site navigation with theme toggle, dropdowns, mobile menu
  - `footer.tsx` — footer content and links
  - `floating-icons.tsx` — WhatsApp contact button and scroll-to-top UI
  - `about/` — reusable about page components like team member cards and testimonial cards
  - `common/` — shared content components such as `FaqSection`, `Hero`, `ImpactStats`, `OurMissionAndVision`, `Program`, and `TaxBenefitNotice`
  - `donations/` — donation form, GPay QR modal, and donation-specific UI
  - `home/` — homepage sections: hero, value proposition, programs preview, live causes, CTA, video
  - `ui/` — shared UI primitives likely sourced from shadcn/ui (button, dialog, form, card, etc.)

- `providers/`
  - `theme-provider.tsx` — React context for light/dark theme and persistence to `localStorage`

- `lib/`
  - `utils.ts` — helper for class name merging (`cn`)
  - `mail/`
    - `transporter.ts` — `nodemailer` transport configuration
    - `sendContactMail.ts` — contact form email composition
    - `sendDonationMail.ts` — donation notification email composition

- `app/api/`
  - `contact/route.ts` — handles `/api/contact` POST requests
  - `donation/route.ts` — handles `/api/donation` POST requests
  - `payments/manual/route.ts` — handles `/api/payments/manual` POST requests

- `app/utils/`
  - `generateUpiQr.ts` — generates UPI QR Data URI using `qrcode`
  - `razorpay.ts` — dynamically loads Razorpay SDK and opens checkout

- `app/services/`
  - `manualPayment.service.ts` — client-side service for posting manual payment / GPay donation data

- `content/` — all site content (JSON + Markdoc blog posts), edited via the Keystatic admin at `/keystatic` (see `CMS.md`)
- `lib/content/` — typed loaders for `content/` (`index.ts`), blog reader (`blog.ts`), icon/colour option maps
- `keystatic.config.ts` — admin panel schema (one form per content file)
- `app/types/` — shared TypeScript types for donations, programs, FAQs, heroes, etc.

- Root config files
  - `package.json`, `pnpm-lock.yaml` / `package-lock.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`

## 3. Main Data Flow

### Page rendering
- Next.js App Router renders pages from `app/`.
- Pages compose reusable UI from `components/` and content from `@/lib/content`, which bundles the JSON files in `content/` at build time.
- Blog posts are read from `content/blog/*.mdoc` with the Keystatic reader (server components).

### Theme flow
- `RootLayoutClient` wraps the app with `ThemeProvider`.
- `ThemeProvider` reads `localStorage` and system preference, then toggles CSS class `dark` on the HTML element.
- `header.tsx` uses `useTheme()` to switch theme.

### Contact form flow
- `app/contact/page.tsx` collects form data in client state.
- On submit, it POSTs to `/api/contact`.
- API route uses `sendContactMail` and `nodemailer` to send an email to `ADMIN_EMAIL`.

### Donation flow
- `app/donate/page.tsx` supports Razorpay and GPay.
- Razorpay flow:
  - user selects amount and fills donation form
  - `loadRazorpay()` dynamically inserts Razorpay SDK script
  - `openRazorpayCheckout()` opens the Razorpay widget with `NEXT_PUBLIC_RAZORPAY_KEY`
- GPay/manual donation flow:
  - user fills donation form
  - `paymentByGPay()` posts JSON to `/api/payments/manual`
  - server sends donation email notification via `sendDonationMail`
- A separate `/api/donation` endpoint exists for donation email handling, but it is not referenced by the current client code.

### Email service flow
- `lib/mail/transporter.ts` configures a Gmail transport using:
  - `ADMIN_EMAIL`
  - `ADMIN_EMAIL_PASS`
- `sendContactMail.ts` sends contact form submissions.
- `sendDonationMail.ts` sends donation request details.

## 4. Key Modules / Components and Responsibilities

- `Header` / `Footer`: navigation and site chrome
- `RootLayoutClient`: theme wrapper, floating actions, analytics, and main page structure
- `ThemeProvider`: client-side theme context and persistence
- `DonatePage`: donation UX and payment method selection logic
- `ContactPage`: contact form UI, POST request logic, and success state
- `ProgramsPage` / `ProgramDetailPage`: program listing and dynamic program detail pages using `app/constants/programsData`
- `AboutPage`: organization about page with team and testimonial sections
- `GalleryPage`: static gallery UI with image lightbox state
- `LiveCasesPage`: live urgent causes list with donate CTA
- `FaqSection`: reusable FAQ accordion section across pages
- `DonationForm`: donation form fields and data binding
- `loadRazorpay` / `openRazorpayCheckout`: payment SDK loader and Razorpay integration
- `manualPayment.service`: API client for manual/GPay donation requests
- `sendContactMail` / `sendDonationMail`: server-side mail composition
- `transporter`: nodemailer transport setup

## 5. Database / Models

- There is no database layer or ORM in this codebase.
- Content is stored as files in `content/` (Git-based CMS via Keystatic); edits from the admin panel are commits to GitHub.
- Email notifications are the only server-side persistence behavior.
- The blog list page is static only; blog detail route pages are not implemented in the current codebase.

## 6. API Endpoints

- `POST /api/contact`
  - Receives contact form data
  - Validates required fields (`name`, `email`, `message`)
  - Sends email via `sendContactMail`

- `POST /api/donation`
  - Receives donation data
  - Sends email via `sendDonationMail`

- `POST /api/payments/manual`
  - Receives manual donation/GPay data
  - Sends email via `sendDonationMail`

No GET endpoints or database-backed routes are present.
- `/api/donation` exists but is unused by the current page components.

## 7. Setup / Installation Steps

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create environment variables locally, for example in `.env.local`:
   ```env
   ADMIN_EMAIL=your-email@gmail.com
   ADMIN_EMAIL_PASS=your-email-password-or-app-password
   NEXT_PUBLIC_RAZORPAY_KEY=your-razorpay-key
   ```
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000`.

### Production build
```bash
npm run build
npm run start
```

## 8. Important Conventions and Patterns

- Uses the **Next.js App Router** structure with `app/` directories and route segments.
- Client-only functionality is annotated with `"use client"`, mainly for interactive pages and custom hooks.
- Styling is based on Tailwind utility classes and a small `cn()` helper for class merging.
- Content is centralized in `content/` and accessed through `@/lib/content`; never hard-code editable text in components.
- UI is modularized into domain-specific folders: `components/home`, `components/about`, `components/donations`, and shared `components/ui` primitives.
- Payment logic is separated into `app/utils/` for SDK behavior and `app/services/` for API request logic.
- Email functions are centralized under `lib/mail/` with one `transporter` configuration file.

## 9. Notes / Observations

- The Razorpay path is currently gated by `SHOW_RAZORPAY = false` in `app/donate/page.tsx`.
- There is no database; content is managed through Keystatic (Git-based CMS) — see `CMS.md`.
- The project uses both `pnpm-lock.yaml` and `package-lock.json`; the active package manager appears to be npm based on scripts.
- The existing README covers many project details, but `PROJECT_OVERVIEW.md` is intended to capture architecture and code-level behavior.
