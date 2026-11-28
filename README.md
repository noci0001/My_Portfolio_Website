# Samuel Nocita · Portfolio

<img src="public/work/samuel-nocita-headshot.webp" alt="Studio portrait of Samuel Nocita" width="144">

The portfolio presents Samuel’s work across backend engineering, systems programming, industrial automation and applied research. The home page contains the professional timeline and project archive. Technical case studies are available at `/work/<slug>`.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck` and `npm run build` before opening a PR. The previous application had no automated test suite.

## Architecture

- Next.js 16 App Router with React 19 and TypeScript. The portfolio and every case study are prerendered. Server components render all portfolio content, with framework JavaScript for navigation.
- Typed content in `src/content` feeds the homepage, case studies and sitemap. Shared components render the site shell, project cards and technology lists.
- Plain CSS handles layout and responsive breakpoints. The two open-licensed fonts are self-hosted. Active artwork is served as WebP through Next.js image optimisation. The original portfolio imagery remains in `archive/portfolio-images` for historical reference outside the deployed asset directory.
- Built-in Next.js metadata routes provide canonicals, Open Graph data, a favicon, a sitemap and robots rules. With Vercel system environment variables enabled, preview pages add a noindex directive, disallow crawler access and return an empty sitemap. Preview URLs still require normal Vercel access controls where configured.
- The migration replaces the Pages Router, custom Styled Components SSR setup, starter API route and Netlify adapters. npm is the sole package manager. No runtime dependencies were added beyond Next.js and React. ESLint 9 is pinned to the major supported by the React, import and accessibility plugins bundled with the current Next.js lint preset.

## Source audit and editorial decisions

- The portfolio was audited from the existing `main` revision `f1871df`. The GitHub profile and public project snapshots supplemented the supplied career materials. The past portfolio used several static title cards with incorrect language labels and an outdated Lab5 title exists in the profile README. The rebuilt copy uses the historical internship title and verified project languages.
- [Cub3D](https://github.com/thedatab0y/cub3D) is a team repository linked by the existing portfolio. Its C parser sources credit Samuel. The [Philosophers source](https://github.com/noci0001/42_philosophers) implements POSIX threads and mutexes. The README also discusses process and semaphore variants, which were absent from the inspected source and from the separate early public snapshot.
- [Webserv](https://github.com/noci0001/42_Webserv) documents Samuel’s request-parsing and frontend scope. [Minishell](https://github.com/noci0001/42_Minishell) documents the split between parsing and execution. [Fractol](https://github.com/noci0001/42_FRACTOL) includes the Mandelbrot render reused on the case-study page. [Efferus](https://github.com/noci0001/Final_Efferus) is a historical public snapshot, so the case study also draws on supplied career materials. The Efferus image is cropped from the original portfolio to omit an old traffic claim.
- [Johnsons](https://github.com/noci0001/Restaurant_Website_Johnsons_Vlissingen) includes a React codebase and project screenshots. Its reservation link points to the homepage in the inspected snapshot. The case study describes that link and leaves booking-system functionality for confirmation.
- All 12 historical 42 projects are represented. The archive uses stable public repositories or local case studies where available. Assessment scores and readership or performance metrics were left out of public case studies pending confirmation. The telemetry and controls visuals use illustrative data and concepts.

## Items for Samuel to review

| Item | Current treatment |
| --- | --- |
| GreenWaves start month | Italy and “Present” pending confirmation of November 2024 versus January 2025. |
| Apple responsibilities | Role, location and dates only. |
| Volkswagen project month and ownership | “Summer 2023” and a team-level technical stack. Individual component ownership needs confirmation. |
| 42 Wolfsburg end date | Started in 2022. End date and qualification remain open. |
| Johnsons dates and booking | Dates and booking workflow need confirmation. |
| TRANSMASK | Research and product innovation concept. Publication details, authorship and material specifications need verification. |
| CV and project figures | An approved current CV, 42 assessment records, Bosch measurement context and Efferus readership figures can be reviewed separately. |

## Deployment

The existing Vercel project can use its standard Next.js build with Node.js 24. Use the Git-triggered Preview for `portfolio-rebuild-2026` where the project integration is enabled. Keep the PR open for review and request Samuel’s explicit approval before promoting any deployment or merging into `main`.
