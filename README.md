# Kerala Health Portal

A responsive single page portal for the Department of Health and Family Welfare, Government of Kerala. Built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion and Leaflet.

## Setup

1. Install Node.js 20 or later.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open `http://localhost:3000`.
5. Check production output with `npm run build` and code quality with `npm run lint`.

The grievance form validates in the browser and at `app/api/grievance/route.ts`. Its current handler returns a confirmation reference; connect your case management service there before accepting real submissions.

## Replace sample clinic data

Edit `lib/clinics.ts` to replace the six labelled sample clinics. Each entry uses latitude and longitude, specialty names, and a sample consultation fee. The doctor finder and Leaflet map read from this list.

## Background image

The page and opening splash both load the unmodified photograph from `public/preview.webp`. Keep the original file at that path.
