# Edge Ambassador Operations

Edge Ambassador Operations is a responsive web application for coordinating and growing the ambassador program for the Edge self-custody crypto wallet. It is designed to connect program administrators with ambassadors through activity reporting, proof-of-work review, resource distribution, and performance analytics.

> **Project status:** This repository currently contains the responsive ambassador dashboard foundation. Authentication, submission workflows, admin review tools, analytics, and resource management are part of the product vision and are not yet implemented.

## Product goals

- Give ambassadors a clear view of their activity, referrals, performance, and program resources.
- Help administrators manage ambassador profiles, review submissions, and understand program-wide results.
- Make activity reporting and proof-of-work collection consistent across events and social platforms.
- Support reliable reporting timelines, including the 72-hour post-event submission target.

## Users

### Program administrators

Program administrators and operations leads manage the ambassador directory, tiers, and role add-ons. They publish official learning materials and brand assets, review submissions, and monitor program performance and reporting timelines.

### Edge ambassadors

Ambassadors submit post-event reports and social media activity, share supporting proof, track reach and wallet onboardings, monitor tier progression, and access official program resources.

## Product capabilities

The planned product includes the following areas:

| Area | Capabilities |
| --- | --- |
| Authentication and onboarding | Shared entry point for administrators and ambassadors; Google SSO and credential login; role-specific profile setup and handle availability checks. |
| Dashboards | Program-wide view of ambassadors, pending submissions, activity, and shortcuts for administrators; personal performance, tier standing, and submission entry point for ambassadors. |
| Activity reporting | Post-event reports with event details, attendance, wallet onboardings, live demos, photographic proof, debrief notes, and reusable asset confirmation. Reports target submission within 72 hours of an event. |
| Social media reporting | Submission records for X, LinkedIn, Reddit, Instagram, YouTube, and CoinMarketCap, including post URL, publication date, impressions, views, likes, and reach. |
| Submission review | Administrator review queue with filters, an inspector view, approve, request changes, reject, batch approval, and CSV export. |
| Reports and analytics | Executive KPIs, submissions over time, impressions by platform, top ambassador performers, and a searchable ambassador summary. |
| Resource hub | Administrator publishing and organization tools, plus a categorized resource library for ambassadors. |

## Current implementation

The current home route is a responsive ambassador dashboard concept. It includes performance summary cards, an earnings chart, a referral link panel, and a recent referrals table. The values are static presentation data; authentication, persistence, referral actions, and the broader workflows described above are not connected yet.

## Tech stack

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4

## Getting started

### Requirements

- Node.js compatible with the installed Next.js version
- npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build. Run `npm run build` first. |
| `npm run lint` | Run ESLint. |

## Repository structure

```text
app/
  favicon.ico      App icon
  globals.css      Global design tokens and responsive dashboard styles
  layout.tsx       Root layout and page metadata
  page.tsx         Ambassador dashboard home route
public/            Static assets
```

```bash
npm run lint
npm run build
```
