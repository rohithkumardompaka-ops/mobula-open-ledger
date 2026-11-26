# MOBULA — Open Environmental Ledger for India

**Mobula** is a serious, public-interest environmental documentation platform and decentralized remediation ledger for India. Instead of routing citizen complaints into opaque municipal black holes, Mobula tracks verified pollution sites, identifies responsible authorities, exposes remediation bottlenecks, and connects hazards to NGOs and community action.

## Key Features
- **Public Ledger & Search (`/explore`)**: Real-time multi-faceted filtering across pollution categories (Air, River, Industrial, Landfill, Wetland), severity, duration, scale, status, and region.
- **Interactive Hazard Map (`/map`)**: Leaflet-powered map of India using high-contrast grayscale CartoDB tiles (automatically switching between Positron Light and Dark Matter Dark themes) synchronized with a live site directory.
- **Investigative Site Dossiers (`/site/:id`)**: Detailed breakdown of each site including a 9-stage remediation timeline, responsible authorities, active initiatives, evidence sources, and honest complaint-channel transparency (falling back to CPGRAMS rather than fabricating municipal links).
- **Honest State Coverage (`/states`, `/state/:stateId`)**: Explicitly flags under-documented states as *"Nobody has looked yet"* or *"Insufficient Data"* so blank areas are never mistaken for clean environments.
- **Privacy-First Citizen Reporting (`/report`)**: 5-step reporting workflow with file validation, spam honeypot protection, EXIF metadata safety guidance, and mandatory maintainer review before publication.
- **Gemini AI Triage Architecture**: Designed to use multimodal Gemini prompts to verify citizen photos against text descriptions, assign standardized Severity Indices, and classify hazards into structured JSON dossiers.
- **Open Data Export (`/data`)**: Transparent data dictionary and one-click CSV export.
- **Maintainer Admin Portal (`/admin/dashboard`)**: Split-pane triage queue, stale-site maintenance tracker, and immutable audit trail.
- **Intentional Light / Dark / System Theme**: Zero-flash theme persistence across all components and map tiles.

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Mapping**: Leaflet + React-Leaflet (CartoDB Positron / Dark Matter)
- **Routing & SEO**: React Router v6, React Helmet Async

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

## Project Structure
```text
src/
├── components/
│   ├── layout/Navbar.tsx
│   ├── SEO.tsx
│   └── ThemeToggle.tsx
├── context/
│   └── ThemeContext.tsx
├── data/
│   └── seedData.ts
├── pages/
│   ├── admin/AdminDashboard.tsx
│   ├── About.tsx
│   ├── Data.tsx
│   ├── Explore.tsx
│   ├── Home.tsx
│   ├── Initiatives.tsx
│   ├── Map.tsx
│   ├── Methodology.tsx
│   ├── NotFound.tsx
│   ├── Report.tsx
│   ├── Safety.tsx
│   ├── SiteDetail.tsx
│   ├── StateDetail.tsx
│   └── States.tsx
├── App.tsx
├── index.css
└── main.tsx
```

## License
Open Data & Platform Code released under CC BY-SA 4.0 / MIT.
