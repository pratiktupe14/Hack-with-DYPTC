# REMAINING_FRONTEND_ISSUES.md — Hack With DYPTC 2027

**Updated:** 2026-12-22 (Phase 12 Complete)  
**Scope:** Honest inventory of remaining non-blocking items prior to backend integration and public launch.

---

## 1. Visual & Asset Gaps

1. **Missing Character Artwork (`22 / 25` slots):** Only `/` (`avengers-ensemble`), `/rules` (`captain-america`), and `/register` (`spider-man`) currently have local character artwork. The other 22 character themes continue using original non-character environment matte paintings with zero generic placeholder boxes or cubes. See [CHARACTER_ASSET_REQUIREMENTS.md](CHARACTER_ASSET_REQUIREMENTS.md).
2. **Missing 3D Models (`0 / 25` `.glb`/`.gltf`):** No Draco-compressed `.glb` models have been supplied yet. The R3F host (`src/scenes/core/character-scene.tsx`) is ready once licensed models are placed in `public/assets/models/characters/`.
3. **Licensing Clearance Pending (`3` user-supplied artworks):** `endgame-hero.webp`, `infinity-war-hero.webp`, `captain-america-hero.webp`, and `spider-man-hero.webp` are integrated locally for design preview only (`licensing.verified: false`). Obtain formal rights/licensing review (or replace with original licensed artwork) before any public production deployment.
4. **Environment Backdrop Resolution:** Current 10 original environment matte paintings in `public/assets/images/environments/` are `1344×756` (`16:9`), below native Full HD (`1920×1080`) or 4K (`3840×2160`).
5. **Non-Character Content Pending:** Official campus photography, gallery photos/videos, confirmed sponsor logos, mentor/judge/organizer portraits, official sponsorship proposal PDF, and finalized problem statement PDFs are not yet supplied.

---

## 2. Device & Browser Testing Limitations

1. **Physical Mobile Camera QR Scanning:** `LiveQrCameraScanner` (`getUserMedia` + `<video>` + `<canvas>` + `jsQR`) passed end-to-end automated testing using a synthetic `canvas.captureStream()` playing an ISO QR PNG, but has **not** yet been tested on a physical iOS Safari / Android Chrome handset over HTTPS. Verify camera focus, torch/auto-exposure, and permission prompts on real phones prior to event day.
2. **External Link / Mail / Calendar Apps:** `.ics` downloads and CSV/Excel/PDF exports are verified for file creation and content headers locally; real OS calendar and Excel desktop rendering should be spot-checked before launch.

---

## 3. Expected Frontend-Only Architecture Limitations (Awaiting Backend Phase)

1. **Persistence:** All portal state lives in browser `localStorage` (`hwd-2027-command-hub-v1`, `hwd-2027-participant-demo-v1`) synced across tabs via `BroadcastChannel("hwd-2027-sync")`. Clearing browser storage resets state to seeded demo records.
2. **RBAC & Direct-Route Security:** Frontend role guards (Judge governance locks, Volunteer department permissions, Admin-only COI clear / feedback publish) enforce UX constraints in UI state only. Real authorization **must** be enforced server-side (Supabase RLS / API middleware) during backend integration.
3. **Authentication, Payments & Communications:** No Supabase auth, payment gateway (Razorpay/UPI), email/SMS notifications, or cloud object storage (PPT/PDF uploads) exist yet.
4. **Pending Event Approvals:** Exact team size min/max, registration opening/closing dates, problem statement release date, detailed 28-hour Day 1/Day 2 clock times, and official contact phone/email values remain `TBA` / `"Pending confirmation"` in `src/config/event.ts`.
