# Ourbit

Thai-language shared-space prototype built with React, TypeScript, Vite and Tailwind CSS. Includes an original SVG lake cover and locally bundled fonts.

## Run locally

Use Node 22.12+ or Node 24. Run `npm ci` and `npm run dev`. Run `npm run build` for type checking and a static build in dist, then `npm run preview` to test it.

## Try it

- Open the space picker to create a space. Choose a relationship type and enter comma-separated display names. Types set the label and icon. Tools are shared across types.
- Switch simulated profiles with the avatar. Record a mood, write a photo journal or select mutual reveal and switch profiles to complete the entry.
- Plan events, track goals, redeem coupons, schedule letters and record expenses. Expenses are averaged equally across all members.
- Sample spaces appear on first visit. Browser storage key ourbit-v1 holds all entries including resized JPEG images. Clearing site data deletes local changes.

## Boundaries

Single-browser demo only. Use fictional data. Profiles are not authenticated. Anyone with browser access can read local data. Reveal conditions use client time and UI state only. Storage is limited. Avoid editing from multiple tabs simultaneously.

Before multi-device use, implement authentication, invitations, membership authorization and server-enforced release policies, persistent storage, media access controls and backup/export.
