<p align="center">
  <img src="assets/blanc-home-hero-final.png" alt="BLANC Living Mobile hero" width="100%" />
</p>

<h1 align="center">BLANC Living Mobile</h1>

<p align="center">
  A refined mobile experience for luxury garment care—designed around quiet detail,
  effortless booking, and the visual language of BLANC Living.
</p>

<p align="center">
  <a href="https://expo.dev/"><img src="https://img.shields.io/badge/Expo-54-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo 54" /></a>
  <a href="https://reactnative.dev/"><img src="https://img.shields.io/badge/React_Native-0.81-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native 0.81" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.9" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-B8964E?style=for-the-badge" alt="MIT License" /></a>
</p>

<p align="center">
  <strong>iOS</strong> &nbsp;·&nbsp; <strong>Android</strong> &nbsp;·&nbsp; <strong>Expo Go</strong>
</p>

---

## The experience

BLANC Living Mobile translates the BLANC garment-care experience into a polished React Native application. It combines editorial storytelling with practical customer journeys, from exploring specialist services to scheduling a collection and reviewing an order.

| Discover | Book | Manage |
| --- | --- | --- |
| Editorial home experience | Four-step booking flow | Local order tracking |
| Eight specialist services | Collection or studio drop-off | Customer account screen |
| Bridal care and BLANC+ | Date and time selection | Booking references |
| Process and sustainability | Contact and address validation | Service status timeline |
| Four London studios | Booking review and confirmation | Persistent in-session navigation |

### Highlights

- Luxury mobile-first interface with a warm ivory, black, and gold palette
- Animated service banner and automatically advancing testimonial slider
- Center-snapping horizontal service cards
- Service detail pages for cleaning, tailoring, bridal, leather, laundry, home textiles, CO₂/ozone, and business care
- Dedicated bridal, process, studio, membership, business, about, account, order, and booking screens
- Expandable FAQs, footer navigation, newsletter link, and social links
- Keyboard-aware forms and responsive spacing for smaller devices
- Reusable buttons, headings, heroes, cards, and navigation components

## Quick start

### Requirements

- [Node.js](https://nodejs.org/) **20.19 or newer**
- npm
- [Expo Go](https://expo.dev/go) on a physical device, or an Android/iOS simulator

### Install

```bash
git clone https://github.com/benzibrahim/blanc-living-mobile.git
cd blanc-living-mobile
npm install
```

### Run with Expo

```bash
npm start
```

When the Expo terminal opens:

- Scan the QR code with Expo Go on Android.
- Scan it with the Camera app on iPhone, then open the Expo Go link.
- Press `a` for an Android emulator.
- Press `i` for an iOS simulator on macOS.
- Press `w` to start the web version.

If your phone cannot reach the development server, keep both devices on the same Wi-Fi network and try:

```bash
npx expo start --tunnel
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Start the Expo development server |
| `npm run android` | Start Expo and open Android |
| `npm run ios` | Start Expo and open iOS |
| `npm run web` | Start the web version |
| `npm run typecheck` | Validate TypeScript without generating files |
| `npm run check` | Run TypeScript and Expo dependency checks |

## Project map

```text
blanc-living-mobile/
├── App.tsx                       # Navigation state and screen routing
├── app.json                      # Expo application metadata
├── assets/                       # App icons and editorial imagery
├── src/
│   ├── components.tsx            # Header, bottom nav, buttons, heroes and FAQs
│   ├── data.ts                   # Services, studios, FAQs and image sources
│   ├── theme.ts                  # Colour, typography and shared spacing tokens
│   ├── types.ts                  # Navigation, booking and domain types
│   └── screens/
│       ├── HomeScreen.tsx        # Home experience, sliders and footer
│       ├── ServicesScreens.tsx   # Service listing and detail screens
│       ├── EditorialScreens.tsx  # Bridal, process, studios, membership and about
│       ├── ClientScreens.tsx     # Booking, orders and account flows
│       └── BusinessScreen.tsx    # Business services and enquiry flow
├── index.ts                      # Expo entry point
└── package.json                  # Dependencies and scripts
```

## Navigation

Navigation is intentionally lightweight and lives in `App.tsx`. A typed route history controls the active screen and supports back navigation without requiring a navigation framework.

```text
Home
├── Services → Service detail → Book
├── Bridal care → Book
├── How it works
├── Studios
├── BLANC+
├── Business
├── About
├── Orders
└── Account
```

## Customisation

### Brand styling

Update colours, typography, spacing, and shared input styles in `src/theme.ts`.

### Content

Edit services, locations, FAQs, materials, and image references in `src/data.ts`.

### Images

Local editorial assets live in `assets/`. Some service and studio imagery is loaded from the BLANC Living CDN, so those images require an internet connection.

## Validation

Before committing changes, run:

```bash
npm run check
```

The current project is aligned with Expo SDK 54, React Native 0.81, and React 19.1.

## Current scope

This repository is a front-end mobile implementation. Bookings and orders are stored in memory for the current app session. Authentication, payments, email delivery, persistent order storage, and production APIs still require a secure backend before a public release.

## License and acknowledgement

The source code is available under the [MIT License](LICENSE).

This project is a mobile implementation inspired by [BLANC Living](https://blancliving.co/). Brand names, copy, and imagery remain the property of their respective owners.

---

<p align="center">
  <strong>Care. Repair. Rewear.</strong><br />
  Built with React Native, Expo, and an eye for detail.
</p>
