# PureView – Window Cleaning Landing Page

A fully responsive landing page for PureView, a Swedish window cleaning service. Built with React + Express + TypeScript.

## Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Shadcn UI
- **Backend**: Express (serves static frontend + API)
- **Routing**: wouter
- **Data fetching**: @tanstack/react-query

## Structure
```
client/src/
  pages/
    home.tsx           - Main page
  components/
    layout/
      Navbar.tsx       - Sticky top navbar with mobile hamburger menu
    landing/
      Hero.tsx         - Hero section + As Seen In marquee
      Features.tsx     - About, Stats, 74% dark section, Benefits
      Contact.tsx      - Testimonials, CTA, FAQ accordion, Footer
```

## Design
- Theme: light, green primary (hsl(152, 55%, 30%))
- Swedish language content matching the PureView brand
- All CTA buttons link to https://pureview.se/bokning
- Mobile-first responsive layout

## Running
The `Start application` workflow runs `npm run dev` which starts an Express + Vite dev server on port 5000.
