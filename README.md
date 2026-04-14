# Meridian Admit Prototype

A portfolio-style mobile-first React prototype for a Bangladesh-based overseas university admission agency. The experience is intentionally frontend-only: realistic dummy data, polished transitions, premium phone-frame desktop preview, and two connected role flows inside one product.

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React

## Foundation

- Shared design tokens for brand color, device width, surface feel, radius, and shadow depth live in [`src/index.css`](./src/index.css).
- Reusable UI primitives live in [`src/components/ui/primitives.tsx`](./src/components/ui/primitives.tsx), including button, surface card, chip, badge, input, progress bar, stepper, tab bar, timeline, and upload card.
- The Android-style desktop preview shell and bottom navigation live in [`src/components/layout/AppLayout.tsx`](./src/components/layout/AppLayout.tsx).

## Prototype notes

### Design concept

The visual direction aims for calm premium product design rather than startup fluff or enterprise heaviness. Deep blue and slate establish trust, warm neutrals keep the app approachable, emerald handles progress and completion, and selective cyan highlights add an AI-forward feel without overpowering the academic tone.

### Navigation structure

- Pre-auth: `/`, `/onboarding`, `/auth/login`, `/auth/signup`, `/role-select`
- Student flow: `/student/profile-setup`, `/student/home`, `/student/ai-chat`, `/student/recommendations`, `/student/university/:id`, `/student/checklist/:id`, `/student/documents`, `/student/progress`, `/student/saved`, `/student/notifications`
- Staff flow: `/staff/dashboard`, `/staff/applications`, `/staff/applications/:id`, `/staff/documents`, `/staff/students`, `/staff/students/:id`

### Student vs staff logic

- Student screens are supportive, guided, and outcome-oriented: profile completion, AI counselling, shortlist confidence, documents, and progress momentum.
- Staff screens are denser and more operational: KPI visibility, triage queues, application filtering, document verification, notes, and timeline oversight.
- Both sides share the same design system and device shell so the product still feels like one coherent platform.

### Assumptions

- The prototype is frontend-only and intentionally uses realistic dummy data instead of live APIs.
- Authentication, uploads, AI responses, and status updates are simulated for presentation quality.
- A single mobile product contains both user roles for assignment purposes, with staff and student flows separated by route groups rather than backend permissions.

## Run locally

```bash
npm install
npm run dev
```
