# Intellia NextGen Solutions — Frontend

A responsive, multi-page React + TypeScript corporate website concept with procedural React Three Fiber environments, Framer Motion interactions and a dark neon design system inspired by the three supplied visual references.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm 9+
- A modern browser with WebGL for the 3D scenes (the rest of the site remains readable if WebGL is unavailable)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Pages
- `/` Home
- `/about` About
- `/training` Intellia Academy
- `/services` Intellia Technologies
- `/ai-solutions` Intellia AI Labs
- `/internships` Internships
- `/projects` Projects / concept gallery
- `/contact` Contact

## Architecture
- `src/components/` shared navigation, sections and reusable UI
- `src/components/three/Scene.tsx` procedural 3D scene system with page-specific scene variants
- `src/pages/Pages.tsx` page composition and form interaction
- `src/data/site.ts` navigation, divisions, course, service and project content
- `src/styles/global.css` responsive design system and motion preferences
- `src/assets/images/` the three supplied visual references

## Important configuration notes
- No official logo file was supplied. The header currently uses an editable geometric placeholder wordmark; replace it with the approved brand SVG/PNG when available.
- No real email address, phone number, WhatsApp number or office address was supplied. The contact page intentionally uses configuration placeholders and does not invent contact details.
- The contact form currently validates in the browser and displays a demo confirmation. It does not transmit or persist personal data. Connect it to a Spring Boot REST endpoint before launch.
- Portfolio entries and Intellia EduAI are labeled as concepts. Replace the sample copy and visuals with approved product/project material before publishing claims.
- The 3D scene is generated procedurally, so no external model downloads are required. For production, consider splitting page scenes into lazy-loaded chunks, adding a static poster fallback and testing on target devices.

## Suggested backend integration
Create a Spring Boot service with a `POST /api/enquiries` endpoint. Validate request fields server-side, apply rate limiting and spam protection, and store submissions in PostgreSQL. Keep database credentials and mail/WhatsApp provider secrets on the server, never in Vite client environment variables. Configure CORS for the deployed frontend origin and use HTTPS.

Suggested enquiry fields: `name`, `email`, `phone`, `interest`, `message`, `createdAt`.

## Deployment
Build with `npm run build` and deploy the `dist/` directory to a static host (for example, Nginx, a CDN-backed static host or a managed frontend platform). Configure SPA fallback so unknown paths serve `index.html`. Deploy the Spring Boot API separately behind HTTPS and set the API base URL through a public frontend environment variable once the endpoint is implemented.
