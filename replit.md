# PawsLink — CAVD Butuan Pet Welfare

PawsLink is a mobile app (Expo / React Native) for the City Animal Veterinary Department of Butuan. It links pets to a digital identity (QR / NFC) and gives different access tiers to civilians, vets, and CAVD admins.

## Architecture

- **Monorepo:** pnpm workspace
- **Active artifact:** `artifacts/pawslink` (Expo, slug `pawslink`, previewPath `/`)
- **Other artifacts:** `artifacts/api-server` (unused by PawsLink — frontend-only), `artifacts/mockup-sandbox`
- **State:** AsyncStorage for role persistence; pet data is in-memory in `constants/data.ts`
- **No backend / no database** — first build is fully frontend per the Expo first-build guidance.

## Stack

- Expo SDK 54, expo-router v6 (file-based routing)
- React Native 0.81, React 19
- @expo/vector-icons (Feather), @expo-google-fonts/inter
- expo-haptics (gated to native), expo-linking (tel: hotlines), expo-blur (iOS tab bar)
- @react-native-async-storage/async-storage for role persistence

## Routes (`artifacts/pawslink/app`)

- `_layout.tsx` — Stack with providers (SafeArea, ErrorBoundary, QueryClient, GestureHandler, Keyboard, Role)
- `(tabs)/_layout.tsx` — 5 tabs (Home, Scan, Adopt, My Pets, Community), iOS BlurView, web 84px tab bar
- `(tabs)/index.tsx` — Dashboard (greeting, 4 quick actions, recent pets)
- `(tabs)/scan.tsx` — Camera viewport simulation + animated scan line + manual ID lookup
- `(tabs)/adopt.tsx` — Adoption Bridge with 4 cosine-similarity sliders → ranked matches
- `(tabs)/my-pets.tsx` — Filterable list (All / Current / Due Soon / Expired)
- `(tabs)/community.tsx` — Bite protocol, dialable hotlines, ordinances
- `role.tsx` — Modal role switcher (civilian / vet / admin)
- `scan/[id].tsx` — Tier-aware scan result (RBAC: tier 1 mask owner, tier 2 full EMR + log vax modal, tier 3 GPS audit trail)
- `pet/[id].tsx` — Hero, vitals dot meters, vax history

## Components (`artifacts/pawslink/components`)

`Card`, `Badge`, `PetAvatar` (deterministic colored circle with initial), `PetListItem`, `RoleChip`, `ScreenHeader`, `Slider` (custom PanResponder).

## Data (`artifacts/pawslink/constants/data.ts`)

6 pets (3 owned by Juan + 3 adoptable shelter pets), vax logs, scan logs, ordinances, bite protocol, hotlines, masking helpers, cosine-similarity matcher.

Demo Pet: **Bantay #PL-8892** (Aspin, vax Expired) — scanner auto-routes here after a 2.4s simulated tag read.

## Roles & Tiers

| Role           | Tier | Access                                             |
| -------------- | ---- | -------------------------------------------------- |
| Civilian/Owner | 1    | Public profile, masked owner, can report stray     |
| Vet/Clinic     | 2    | Full EMR + Log New Vaccination                     |
| CAVD Admin     | 3    | Adds GPS scan audit trail                          |

Persisted in AsyncStorage under `pawslink:role`.

## Workflow

- `artifacts/pawslink: expo` — `pnpm --filter @workspace/pawslink run dev` (Metro on the assigned `$PORT`).
- HMR enabled — only restart on dependency or Metro errors.

## Conventions

- No emojis in UI (Feather icons only).
- Web platform insets: 67px top inset for status bar (handled in ScreenHeader), 84px tab bar height.
- Haptics gated by `Platform.OS !== "web"`.
- Colors centralized in `constants/colors.ts`, accessed via `useColors()`.
