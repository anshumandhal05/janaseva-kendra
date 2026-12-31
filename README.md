# Janaseva Kendra Website & Admin Portal

A clean, mobile-first website and protected admin dashboard for a local **Janaseva Kendra** (Citizen Digital & Documentation Assistance Centre), built with **Next.js (App Router)**, **TypeScript (strict mode)**, **Tailwind CSS**, **Lucide icons**, **Zod**, and **Supabase**.

> **Important Note on Sample Data & Disclaimer:**
> All seeded service prices in `supabase/seed.sql` are **sample kendra service charges** for demonstration purposes, **not official government fees**. Official government portal fees (if applicable) are separate. This application is for an independent citizen assistance centre and does not claim to be an official government website.

---

## Features

### Public Website (`/`, `/services/[slug]`)
- **Sticky Header** with kendra name, navigation, Call button, WhatsApp button, and live **Open Now / Closed** badge calculated in `Asia/Kolkata` (IST).
- **Notice Banner** controlled from Admin Settings.
- **Hero Section** with popular services, Call/WhatsApp actions, and today's IST timing card.
- **Services Directory** with real-time search, category filters (`Identity`, `Certificates`, `Government Schemes`, `Payments`, `Online Forms`, `Print Services`), service cards, a **View documents** modal, and dedicated shareable `/services/[slug]` pages.
- **How It Works**, **Why Choose Us**, **7-Day Weekly Opening Hours**, **Quick WhatsApp Enquiry Form** (also logs enquiries to Supabase), **Contact Section**, **FAQ**, and **Mobile Sticky Call / WhatsApp Bar**.

### Protected Admin Portal (`/admin`)
- **Supabase Auth** login at `/admin/login` (verified server-side against `admin_users` + Row Level Security).
- **Dashboard** (`/admin`): total services, active services, featured services, current IST open/closed status, and recent enquiries.
- **Services Management** (`/admin/services`): search, category filter, add/edit/delete services, required documents list editor (add, edit, remove, reorder), active/featured toggles, and display order.
- **Settings & Timings** (`/admin/settings`): edit kendra name, tagline, place, address, phone, WhatsApp, email, Google Maps link, notice banner text & visibility, weekly hours + holiday toggle, and manual status override (`Auto`, `Force Open`, `Force Closed` with reason).
- **Enquiries** (`/admin/enquiries`): view submitted enquiries and mark them as `contacted` or `completed`.

---

## Architecture

```mermaid
flowchart TD
  Visitor["Public Visitor (Mobile / Desktop)"]
  Admin["Authorized Admin"]

  subgraph NextApp["Next.js App Router (Vercel)"]
    PublicPages["Public Pages (/ and /services/[slug])"]
    StatusCalc["IST Status & Break Engine (src/lib/kendra-status.ts)"]
    EnquiryAPI["Enquiry API (POST /api/enquiries + Zod)"]
    AdminAuth["Protected Admin Layout (/admin/*)"]
    ServerActions["Admin Server Actions (src/app/admin/actions.ts + Zod)"]
  end

  subgraph Supabase["Supabase"]
    Auth["Supabase Auth (Email + Password)"]
    DB["PostgreSQL + RLS (services, site_settings, weekly_hours, enquiries, admin_users)"]
    Storage["Storage Bucket (service-images)"]
  end

  WhatsApp["WhatsApp Deep Link (wa.me)"]

  Visitor -->|"Browse services & timings"| PublicPages
  PublicPages --> StatusCalc
  PublicPages -->|"Read active services, settings, hours"| DB
  PublicPages -->|"Load service pictures"| Storage
  Visitor -->|"Submit enquiry"| EnquiryAPI
  EnquiryAPI -->|"Insert enquiry (anon RLS)"| DB
  Visitor -->|"Pre-filled message"| WhatsApp

  Admin -->|"Sign in (/admin/login)"| Auth
  Admin -->|"Manage services, timings, status, enquiries"| AdminAuth
  AdminAuth -->|"Verify session & admin_users"| DB
  AdminAuth -->|"Upload / replace picture"| Storage
  AdminAuth -->|"Mutate & revalidatePath"| ServerActions
  ServerActions -->|"Admin-only writes (RLS is_admin)"| DB
  ServerActions -->|"Cleanup old images"| Storage
```

---

## 1. Brand Logo & Theme System

### Logo Files
- `public/brand/logo-full.jpg` — Full **Option 7 ("Tree of Services")** logo with "Anshuman Communication — JANASEVA KENDRA" (used in footer, admin login, and Open Graph metadata).
- `public/brand/logo-icon.jpg` — Tree icon only (used in public header, admin header, browser favicon, and branded service placeholders).

### Theme Colour Tokens
Defined in `src/app/globals.css` (`:root` and `@theme inline`):
- Primary Deep Navy: `#073B4C` (`--brand-primary`)
- Secondary Dark Blue: `#0B4F6C` (`--brand-secondary`)
- Brand Teal: `#008C7A` (`--brand-teal`)
- Fresh Green (Open Now / Verified): `#35B558` (`--brand-green`)
- Orange Accent (Badges / Highlights): `#F58220` (`--brand-orange`)
- Soft Backgrounds: `#F7FBF9` (page), `#E8F5F1` (teal), `#EAF7EE` (green), `#FFF1E6` (orange)
- Text & Borders: `#102A33` (main), `#5B6B72` (muted), `#DCE8E3` (border), `#FFFFFF` (cards)

---

## 2. Supabase Project & Storage Setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase dashboard and run:
   1. `supabase/migrations/001_initial_schema.sql` (creates tables, RLS policies, and triggers)
   2. `supabase/migrations/002_service_images.sql` (adds `image_url`, `image_path`, `image_alt` to `services`, creates the public `service-images` Storage bucket, and configures admin-only upload/update/delete policies)
   3. `supabase/migrations/003_status_modes_and_breaks.sql` (adds status override expiry/scope columns to `site_settings` and break-time columns to `weekly_hours`)
   4. `supabase/migrations/004_translations.sql` (adds `translations` and `translation_status` JSONB columns for automatic Odia/Hindi caching)
   5. `supabase/seed.sql` (inserts placeholder kendra settings, 7-day weekly hours, and 12 sample services)
3. **Storage Bucket (`service-images`)**:
   - Created automatically by `002_service_images.sql` with a 5 MB file limit and allowed MIME types (`image/jpeg`, `image/png`, `image/webp`).
   - Public visitors can view images (`SELECT`), while only authenticated users listed in `public.admin_users` can upload, replace, or delete images. No manual bucket creation is required unless your SQL Editor role lacks `storage` permissions.
4. **Create your first Admin User:**
   1. Go to **Authentication -> Users** in Supabase and click **Add user -> Create new user** (enter email + password, and check **Auto Confirm User**).
   2. Copy the created user's `UID`.
   3. Run this SQL in the Supabase SQL Editor (replacing `<USER_UID>` and `<ADMIN_EMAIL>`):
      ```sql
      insert into public.admin_users (user_id, email, role)
      values ('<USER_UID>', '<ADMIN_EMAIL>', 'super_admin');
      ```

---

## 2. Local Development Setup

1. Navigate to the project folder:
   ```bash
   cd janaseva-kendra
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local` and fill in your Supabase keys (from **Project Settings -> API**):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` (public site) and `http://localhost:3000/admin/login` (admin portal).

---

## 3. Deploying to Vercel

1. Push the `janaseva-kendra` folder to a GitHub/GitLab/Bitbucket repository.
2. Import the project in [vercel.com](https://vercel.com).
3. Add the environment variables in **Vercel Project Settings -> Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (your production Vercel URL, e.g. `https://my-kendra.vercel.app`)
4. Deploy!

---

## 5. Service Picture Guidelines & Admin Workflow

- **Recommended Size & Format:** `1200 × 750 px` (16:10 aspect ratio), **JPG, PNG, or WebP**, maximum **5 MB**.
- **Upload:** Open **Admin → Services → Add Service** (or **Edit**), drag-and-drop or tap **Upload Picture**, add descriptive alt text, and click **Create Service / Save Changes**.
- **Replace:** Click **Replace Picture** to upload a new image with a unique filename; saving automatically removes the previous image from Supabase Storage.
- **Remove:** Click **Remove Picture** and save to clear the image from the service and delete it from Storage (a branded tree-icon placeholder is shown instead).

---

## 6. Opening Status Modes, Login/Logout Choices & Break Time

- **Status Modes (`site_settings.status_override`):**
  - `auto`: Follows weekly opening, break, and closing times automatically in `Asia/Kolkata` (IST).
  - `force_open`: Shows **Open Now** even outside regular hours or during a break.
  - `force_closed`: Shows **Closed** even during regular open hours.
  - Overrides support expiry (`Until I log out or change it`, `For today only`, `Until I change it`, or `Until selected date & time`). Expired overrides automatically revert to `auto`.
- **Login Choice:** After a fresh login at `/admin/login`, a modal asks whether to **Use usual timing** or **Force open** (with duration choice). Refreshing the dashboard does not re-open the modal.
- **Logout Choice:** Clicking **Sign Out** opens a confirmation modal to **Return to regular timing**, **Force close** (with duration & optional reason), or **Cancel**.
- **Break Time:** In **Admin → Settings & Timings**, each open day has an **Enable Break Time** toggle, Break Start, Break End, and optional Break Label. During break hours (when in `auto` mode), the public header and timing card display **On Break · Reopens &lt;time&gt;**.
- **Public Status Priority:** `1. Active Force Closed` → `2. Active Force Open` → `3. Usual IST Weekly Timing & Break`.

---

## 7. Hero Background Animation & Multi-Language (EN / ଓଡ଼ିଆ / हिन्दी)

- **Hero Background Animation (`src/components/landing/BackgroundHumanAnimation.tsx`):**
  - Inline SVG + CSS keyframes (`pointer-events-none`, `aria-hidden="true"`) placed as an absolute background layer behind `HeroSection.tsx`.
  - Depicts a seated staff member at a computer, a customer walking in with a document, handover, checking/scan progress, green checkmark, and natural document return with **no hand gestures** and **no caption bubbles**.
  - Respects `prefers-reduced-motion: reduce` by showing a clean static final frame.
- **Languages (`EN`, `ଓଡ଼ିଆ`, `हिन्दी`):**
  - Public switcher in the header persists selection in `localStorage` and `jk_lang` cookie, updating `<html lang="en|or|hi">`.
  - Fixed UI text is stored in `src/lib/i18n.ts`.
  - **Automatic Admin Translation:** When an admin creates or updates a service or site settings, `src/lib/translate.ts` translates the content on the server into Odia (`or`) and Hindi (`hi`) using `GOOGLE_TRANSLATE_API_KEY` (or `AZURE_TRANSLATOR_KEY` + `AZURE_TRANSLATOR_REGION`) while protecting terms like `Aadhaar`, `PAN`, `Voter ID`, `Janaseva Kendra`, `Anshuman Communication`, `WhatsApp`, and `Odisha`. Translations are cached in Supabase (`translations` / `translation_status`), and admins can click **Retry OR/HI** if an API call fails.

---

## 8. Google Search Console & Local SEO Setup

1. **Add Property:** Open [Google Search Console](https://search.google.com/search-console) and add `https://anshumancommunication.vercel.app` as a **URL prefix** property.
2. **Verify Ownership (HTML tag):**
   - Copy the verification `content` code from Google Search Console.
   - Add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<your-verification-code>` in **Vercel → Project Settings → Environment Variables** (Production) and redeploy.
   - Click **Verify** in Search Console.
3. **Submit Sitemap:** In Search Console → **Sitemaps**, submit `https://anshumancommunication.vercel.app/sitemap.xml`.
4. **Request Indexing:** Use **URL Inspection** on `https://anshumancommunication.vercel.app/` and click **Request Indexing**.
5. **Custom Domain:** When connecting a custom domain later, update `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables and redeploy so canonical URLs, `robots.txt`, `sitemap.xml`, and JSON-LD update automatically.

---

## 9. Testing Checklist

- [ ] **Fresh Login & Logout Choice:** Sign in at `/admin/login` and verify the status modal appears once (and does not reappear on refresh). Click **Sign Out** and verify **Return to regular timing**, **Force close**, and **Cancel** work as expected.
- [ ] **Break Time:** Enable a break for today's weekday in **Admin → Settings & Timings** (verify invalid break times show validation errors). Confirm the public weekly hours list shows the break and during break hours the header/timing card show **On Break**.
- [ ] **Force Open / Force Close & Expiry:** Test **Force open** during break/closed hours, **Force close** during open hours, and verify **Dashboard → Live Website Status Control** reflects the mode and public site matches.
- [ ] **Service Picture Upload/Replace/Remove:** Upload a valid JPG/PNG/WebP under 5 MB, verify invalid file types or >5 MB files show an error, replace the image, remove the image, and confirm public cards and `/services/[slug]` update immediately.
- [ ] **Submit Enquiry:** On `/` in **Send an Enquiry**, submit a test enquiry, verify WhatsApp opens, and verify it appears in `/admin/enquiries`.
