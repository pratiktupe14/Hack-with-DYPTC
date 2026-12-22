# CHARACTER_ASSET_REQUIREMENTS.md — Hack With DYPTC 2027

**Updated:** 2026-12-22 (Phase 12)  
**Destination Folders (created & ready):**
- Character hero images (`1920×1080+` WebP/AVIF preferred, originals archived in `source/`): `public/assets/images/characters/`
- Character 3D models (Draco-compressed `.glb` / `.gltf`): `public/assets/models/characters/`

> **Important:** Register a path in `src/config/assets.ts` **only after** the file exists on disk with verified licensing metadata. Never fabricate asset paths or imply official Marvel affiliation.

---

## 1. Already Supplied Locally (`3 / 25` — Licensing Pending Verification)

| Theme ID | Route | Character | Active Image Path | Native Dimensions | Licensing Status |
| --- | --- | --- | --- | --- | --- |
| `avengers-ensemble` | `/` | Full Avengers Ensemble | `public/assets/images/hero/endgame-hero.webp` + `infinity-war-hero.webp` | `1349×1305` & `1125×1285` | `verified: false` (clearance required before public launch) |
| `captain-america` | `/rules` | Captain America | `public/assets/images/characters/captain-america-hero.webp` | `2000×1125` | `verified: false` (clearance required before public launch) |
| `spider-man` | `/register` | Spider-Man | `public/assets/images/characters/spider-man-hero.webp` | `1968×1860` | `verified: false` (clearance required before public launch) |

All three still lack `.glb` 3D models (`0 / 25` present).

---

## 2. Missing Character Artwork (`22 / 25`) & 3D Models (`25 / 25`)

| Priority | Theme ID | Route | Character | Target Image Path | Target 3D Model Path |
| --- | --- | --- | --- | --- | --- |
| P0 | `avengers-ensemble` | `/` | Full Avengers Ensemble (licensed master) | *(active local dual hero)* | `public/assets/models/characters/avengers-ensemble.glb` |
| P0 | `thanos-doom` | `/finale` | Thanos **and** Doctor Doom together | `public/assets/images/characters/thanos-doom-hero.webp` | `public/assets/models/characters/thanos-doom.glb` |
| P0 | `spider-man` | `/register` | Spider-Man | *(active local WebP)* | `public/assets/models/characters/spider-man.glb` |
| P0 | `iron-man` | `/missions`, `/missions/[id]` | Iron Man | `public/assets/images/characters/iron-man-hero.webp` | `public/assets/models/characters/iron-man.glb` |
| P1 | `captain-america` | `/rules` | Captain America | *(active local WebP)* | `public/assets/models/characters/captain-america.glb` |
| P1 | `thor` | `/schedule` | Thor | `public/assets/images/characters/thor-hero.webp` | `public/assets/models/characters/thor.glb` |
| P1 | `hulk` | `/prizes` | Hulk | `public/assets/images/characters/hulk-hero.webp` | `public/assets/models/characters/hulk.glb` |
| P1 | `doctor-strange` | `/timeline` | Doctor Strange | `public/assets/images/characters/doctor-strange-hero.webp` | `public/assets/models/characters/doctor-strange.glb` |
| P1 | `black-panther` | `/sponsors` | Black Panther | `public/assets/images/characters/black-panther-hero.webp` | `public/assets/models/characters/black-panther.glb` |
| P2 | `nick-fury` | `/about` | Nick Fury | `public/assets/images/characters/nick-fury-hero.webp` | `public/assets/models/characters/nick-fury.glb` |
| P2 | `vision` | `/tracks` | Vision | `public/assets/images/characters/vision-hero.webp` | `public/assets/models/characters/vision.glb` |
| P2 | `rescue` | `/become-a-sponsor` | Pepper Potts / Rescue | `public/assets/images/characters/rescue-hero.webp` | `public/assets/models/characters/rescue.glb` |
| P2 | `professor-hulk` | `/mentors` | Professor Hulk | `public/assets/images/characters/professor-hulk-hero.webp` | `public/assets/models/characters/professor-hulk.glb` |
| P2 | `war-machine` | `/judges` | War Machine | `public/assets/images/characters/war-machine-hero.webp` | `public/assets/models/characters/war-machine.glb` |
| P2 | `falcon` | `/team` | Falcon | `public/assets/images/characters/falcon-hero.webp` | `public/assets/models/characters/falcon.glb` |
| P2 | `hawkeye` | `/shortlisted` | Hawkeye | `public/assets/images/characters/hawkeye-hero.webp` | `public/assets/models/characters/hawkeye.glb` |
| P2 | `avengers-victory` | `/results` | Avengers Ensemble | `public/assets/images/characters/avengers-victory-hero.webp` | `public/assets/models/characters/avengers-victory.glb` |
| P2 | `shuri` | `/careers` | Shuri | `public/assets/images/characters/shuri-hero.webp` | `public/assets/models/characters/shuri.glb` |
| P2 | `star-lord` | `/travel` | Star-Lord | `public/assets/images/characters/star-lord-hero.webp` | `public/assets/models/characters/star-lord.glb` |
| P2 | `rocket-raccoon` | `/facilities` | Rocket Raccoon | `public/assets/images/characters/rocket-raccoon-hero.webp` | `public/assets/models/characters/rocket-raccoon.glb` |
| P2 | `scarlet-witch` | `/gallery` | Scarlet Witch | `public/assets/images/characters/scarlet-witch-hero.webp` | `public/assets/models/characters/scarlet-witch.glb` |
| P2 | `vision-faq` | `/faq` | Vision | `public/assets/images/characters/vision-faq-hero.webp` | `public/assets/models/characters/vision-faq.glb` |
| P2 | `black-widow` | `/contact` | Black Widow | `public/assets/images/characters/black-widow-hero.webp` | `public/assets/models/characters/black-widow.glb` |
| P2 | `ant-man` | `/login` | Ant-Man | `public/assets/images/characters/ant-man-hero.webp` | `public/assets/models/characters/ant-man.glb` |
| P2 | `doctor-strange-verify` | `/verify/[id]` | Doctor Strange | `public/assets/images/characters/doctor-strange-verify-hero.webp` | `public/assets/models/characters/doctor-strange-verify.glb` |

---

## 3. Additional Non-Character Media Pending Supply

- Approved D. Y. Patil Technical Campus photography (`/`, `/travel`, `/facilities`).
- Approved event photo/video archive (`/gallery`).
- Confirmed sponsor logos (`/`, `/sponsors`).
- Confirmed mentor, judge, faculty coordinator, and organizing team headshots (`/mentors`, `/judges`, `/team`).
- Approved E-Cell DYPTC logo placement confirmation (original `1280×1280` JPEG located outside workspace).
- Higher-resolution (`1920×1080+`) replacements for the 10 `1344×756` environment matte paintings under `public/assets/images/environments/` if 4K-monitor sharpness is desired.
- Approved sponsorship proposal PDF & published problem statement PDFs.
