# Second Take

Second Take is a film-review site built with Next.js, React, TypeScript, and Payload CMS. The Home and Movie Detail pages read from Payload on each request. The project includes a local SQLite database setup and a seed catalogue of 18 fictional films.

## Local setup

Use Node.js **24.22.3 or newer in the 24.x line**. The repository includes an `.nvmrc` for Node 24. Run these commands from the repository root.

```sh
npm ci
node --input-type=module -e 'import { randomBytes } from "node:crypto"; import { readFileSync, writeFileSync } from "node:fs"; const env = readFileSync(".env.example", "utf8").replace("PAYLOAD_SECRET=", "PAYLOAD_SECRET=" + randomBytes(32).toString("hex")); writeFileSync(".env", env, { mode: 0o600, flag: "wx" })'
npm run db:migrate
npm run seed
npm run dev
```

The setup command creates `.env` from `.env.example`. `DATABASE_URL` defaults to a local SQLite file, and `PAYLOAD_SECRET` is generated locally. Reuse the existing `.env` on subsequent runs. The seed command adds missing sample records and preserves existing records and Home blocks.

## Review the site

- Open [Home](http://localhost:3000/) and use **Read reviews** to reach [The Quiet Harbor](http://localhost:3000/films/the-quiet-harbor). Use **Show spoilers** to reveal the spoiler and **Back to films** to return to Discover films.
- Try [List](http://localhost:3000/?layout=list#discover-films), [Grid](http://localhost:3000/?layout=grid#discover-films), and [Slider](http://localhost:3000/?layout=slider#discover-films). All three share the release-year and genre filters and rating sort. Grid shows six films per page. Slider loops automatically, with arrows and a Play/Pause control.
- Open [Payload admin](http://localhost:3000/admin) and create the first local admin account. Use **Films**, **Reviews**, and **Media** to edit the sample content. Under **Home**, edit the **Featured Film** and **Discover Films** blocks to change the editor’s pick, catalogue heading, or default layout. Reload the public page to see changes. The `?layout=` preview links temporarily override the CMS default.

## Production build

Stop the development server before starting the production server on the same port.

```sh
npm run typecheck
npm run build
npm run start
```

The production server uses the same local environment, database, and media directory set up above. Environment files, SQLite data, runtime uploads, and build artifacts are ignored by Git. The schema migration and sample seed assets are included in the repository.

## Design and sample artwork

The desktop and mobile layouts follow the supplied [Figma reference](https://www.figma.com/design/shQD62oAGMuNB91wyZ0ic5/Task-For-Full-Stack-Developer?node-id=0-1&p=f). The catalogue uses sample film imagery.

Catalogue sample stills are from [Pexels](https://www.pexels.com/license/).

- [One Stop Away](https://www.pexels.com/photo/scenic-bus-stop-by-coastal-mountain-view-40494496/), [Lanterns in the Rain](https://www.pexels.com/photo/a-narrow-alley-with-hanging-lantern-in-a-japanese-city-at-night-19758359/), [The Evening Ferry](https://www.pexels.com/photo/ferry-docked-at-sunset-near-pier-building-35275195/), [Table for Two](https://www.pexels.com/photo/happy-couple-dining-at-a-cozy-restaurant-36861445/), [When Morning Comes](https://www.pexels.com/photo/charming-european-street-in-early-morning-light-29232404/)
- [The Last Screening](https://www.pexels.com/photo/empty-red-seats-in-movie-theater-7991179/), [The Weather House](https://www.pexels.com/photo/blurry-city-lights-behind-a-rainy-window-at-night-9501140/), [Low Frequency](https://www.pexels.com/photo/vintage-radio-on-table-19920957/), [The Quiet Mile](https://www.pexels.com/photo/narrow-road-in-misty-forest-5590065/), [Between Stations](https://www.pexels.com/photo/modern-empty-train-station-platform-in-daylight-30011235/)
- [A Room for Notes](https://www.pexels.com/photo/quiet-library-aisle-with-study-desk-by-window-39903736/), [Almost a Song](https://www.pexels.com/photo/a-piano-standing-in-the-middle-of-a-room-11858825/), [A Road in August](https://www.pexels.com/photo/remote-desert-road-at-sunrise-with-distant-mountains-32901665/), [Field of Hours](https://www.pexels.com/photo/the-field-at-dawn-5948945/), [The Mountain Line](https://www.pexels.com/photo/train-between-mountains-11482487/), [Midnight Kitchen](https://www.pexels.com/photo/traditional-japanese-restaurant-exterior-at-night-35132876/), [Across the River](https://www.pexels.com/photo/view-of-mountains-and-river-from-a-public-vehicle-window-11325748/)

The Quiet Harbor still was made with the built-in ImageGen tool using this prompt.

```text
Use case: stylized-concept. Asset type: wide sample film still for the fictional drama The Quiet Harbor. Photorealistic cinematic frame, composed at roughly 16:10. A solitary lighthouse keeper in a dark coat stands on rocky coast at blue hour, looking across a calm cold harbor toward a glowing lighthouse. Blue-gray sea, overcast sky, subtle warm beacon, restrained natural film grain. No text, logos, or borders.
```
