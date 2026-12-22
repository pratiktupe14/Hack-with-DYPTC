# ASSET_VERIFICATION_REPORT.md — Hack With DYPTC 2027 (Avengers Edition)

**Updated:** 2026-12-22 (Phase 12 Complete Asset Inventory)  
**Scope:** Frontend-only visual and asset verification. **Three character theme slots now render user-supplied local artwork pending formal licensing clearance (`licensing.verified: false`).** No native 4K resolution is claimed for any asset.

---

## 0. Complete `public/assets/` File Inventory (22 Files, SHA256 Audited)

| Relative Path | Dimensions / Format | Size (Bytes) | SHA256 (first 16) | Role / Route | Licensing |
| --- | --- | ---: | --- | --- | --- |
| `public/assets/images/hero/endgame-hero.webp` | `1349×1305` WEBP | 391,608 | `64681D99A9464BC3` | `/` left dual hero | `verified: false` |
| `public/assets/images/hero/infinity-war-hero.webp` | `1125×1285` WEBP | 318,180 | `DEA18AF21D383AE5` | `/` right dual hero | `verified: false` |
| `public/assets/images/hero/source/endgame-source.jpg` | `1349×2000` JPEG | 1,462,327 | `3194AFA7D078C4AB` | Untouched archive (unserved) | `verified: false` |
| `public/assets/images/hero/source/infinity-war-source.jpg` | `1125×2000` JPEG | 880,567 | `28CEC25C667C5FE8` | Untouched archive (unserved) | `verified: false` |
| `public/assets/images/characters/captain-america-hero.webp` | `2000×1125` WEBP | 97,534 | `F49ACD36F06A6218` | `/rules` character hero | `verified: false` |
| `public/assets/images/characters/source/captain-america-source.webp` | `2000×1125` WEBP | 97,534 | `F49ACD36F06A6218` | Untouched archive (same bytes as supplied) | `verified: false` |
| `public/assets/images/characters/spider-man-hero.webp` | `1968×1860` WEBP | 163,218 | `E698AE781E712B3C` | `/register` character hero (`q=86` derivative) | `verified: false` |
| `public/assets/images/characters/source/spider-man-source.jpg` | `1968×1860` JPEG | 304,991 | `B4089439FE2B9616` | Untouched archive (unserved) | `verified: false` |
| `public/assets/images/environments/command-cyan-deck.jpg` | `1344×756` JPEG | 546,955 | `65E13EE8E83918E0` | Original non-character backdrop | Original |
| `public/assets/images/environments/crimson-noir-horizon.jpg` | `1344×756` JPEG | 512,070 | `E5A084EA23B08849` | Original non-character backdrop | Original |
| `public/assets/images/environments/finale-dual-rift.jpg` | `1344×756` JPEG | 658,138 | `5103276327EE87BB` | Original non-character backdrop | Original |
| `public/assets/images/environments/home-cosmic-nebula.jpg` | `1344×756` JPEG | 561,867 | `C50A642FE421FE4F` | Original non-character backdrop | Original |
| `public/assets/images/environments/missions-gold-lab.jpg` | `1344×756` JPEG | 520,427 | `5ACBEDB76088B19E` | Original non-character backdrop | Original |
| `public/assets/images/environments/prizes-gold-hall.jpg` | `1344×756` JPEG | 531,153 | `35064A0003806684` | Original non-character backdrop | Original |
| `public/assets/images/environments/register-cyber-skyline.jpg` | `1344×756` JPEG | 475,784 | `74FF302B05271A2D` | Original non-character backdrop | Original |
| `public/assets/images/environments/royal-violet-obsidian.jpg` | `1344×756` JPEG | 489,401 | `D7C8338AF334AAC9` | Original non-character backdrop | Original |
| `public/assets/images/environments/schedule-storm-sky.jpg` | `1344×756` JPEG | 512,016 | `42161AA7138E2651` | Original non-character backdrop | Original |
| `public/assets/images/environments/timeline-amber-nebula.jpg` | `1344×756` JPEG | 544,240 | `3CA9914ABBE482E2` | Original non-character backdrop | Original |
| `public/assets/images/README.md` | Text | 396 | `92583FF0AF8F9488` | Directory documentation | Internal |
| `public/assets/images/characters/README.md` | Text | 517 | `6244F76B1CD01CC6` | Missing character image guide | Internal |
| `public/assets/models/README.md` | Text | 517 | `6D781AB312808FA5` | 3D model host guide | Internal |
| `public/assets/models/characters/README.md` | Text | 320 | `D2C5AA4688E89D14` | Missing GLB model guide | Internal |

> **Duplicate Check:** Zero accidental duplicate files. `captain-america-hero.webp` matches `source/captain-america-source.webp` intentionally as an untouched backup copy.

---

## 1. Summary Status Counts

- **Character image slots (`25` themes, excluding `legal-default`):** `3` integrated locally (`avengers-ensemble` `/`, `captain-america` `/rules`, `spider-man` `/register` — all `status: "placeholder"`, `licensing.verified: false`); **`22` remaining `missing`**.
- **3D `.glb` / `.gltf` models:** **`0 / 25`** supplied.
- **Generic 3D placeholders removed:** `original-procedural-scene.tsx`, `trophy-scene.tsx`, `arc-reactor.tsx`, `portal-effect.tsx`, `energy-particles.tsx` — all confirmed deleted.
- **Broken image references across all 29 public routes (Playwright production audit):** `[]` (`0` broken, `0` unloaded hidden duplicates after Phase 12 single-image `.character-mask-responsive` upgrade).
- **Exact missing target paths:** See [CHARACTER_ASSET_REQUIREMENTS.md](CHARACTER_ASSET_REQUIREMENTS.md).

---

## 2. Single-Image Responsive Delivery & Optimization (Phase 12)

- `src/scenes/core/character-scene.tsx` uses a **single** responsive `<Image priority quality={85} />` with CSS `.character-mask-responsive` (vertical feather on `<1024px`, 3-edge `mask-composite: intersect` on `>=1024px`).
- Eliminated duplicate mobile/desktop image downloads and unloaded hidden `<img>` nodes on `/rules` and `/register`.
- Verified served image transfer sizes in production `next start` (`1440×900`):
  - `/` (`3` imgs): `223 KB`
  - `/rules` (`2` imgs): `42 KB`
  - `/register` (`2` imgs): `53 KB`
