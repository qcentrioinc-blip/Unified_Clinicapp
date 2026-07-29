# Unified Clinicapp

Marketing website for **Unified Clinicapp** — an EHR & PMS platform for clinics, hospitals, home healthcare, and long-term care.

## Tech stack

- React 19 + TypeScript + Vite
- Tailwind CSS 4
- Framer Motion / GSAP (animations)
- React Router 7
- EmailJS (contact forms)
- Playwright (e2e)

## Getting started

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |
| `npm run test:e2e` | Playwright e2e suite |

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/physician`, `/admin`, `/nurse`, `/receptionist`, `/insurance-coordinator` | Role pages |
| `/pricing`, `/clinic-app` | Product pages |
| `/marketplace`, `/platform` | Marketplace & Platform |
| `/built-for/:type` | Long-term care, home healthcare, clinics & hospitals |
| `/contact-us` | Contact |

Legacy `/industries/ehr-and-pms/*` URLs redirect to the canonical paths above.

## Environment

Contact forms expect EmailJS vars in `.env`:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ADMIN=
VITE_EMAILJS_TEMPLATE_USER=
VITE_EMAILJS_PUBLIC_KEY=
```

## Project structure

```
src/
  App.tsx
  layouts/EhrLayout.tsx      # Navbar + Outlet (no footer)
  pages/
  routes/
  components/
    Unified_Clinicapp/       # Product feature modules
      Admin/
      Physician/
      Nurse/
      Receptionist/
      InsuranceCoordinator/
      Pricing/
      BuiltFor/
      ClinicApp/
      ContactForm/
      Navbar/
    home/                    # Landing sections
    marketplace/
    platform/
    shared/
  styles/
public/
```
