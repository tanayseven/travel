# Travel planner

Day-by-day itineraries for different trips. Each trip has a map, a timed list of stops, a "hidden spots" filter and a visited checklist that is saved in the browser. Built with SvelteKit and npm, with Node managed by [mise](https://mise.jdx.dev).

## Run it

```sh
mise install    # installs the Node version in mise.toml
mise run dev    # installs dependencies if needed, then starts the dev server
```

| Task | What it does |
| --- | --- |
| `mise run dev` | Dev server |
| `mise run check` | Type-check |
| `mise run build` | Static site in `build/`, ready for any static host |
| `mise run preview` | Build, then serve the result |

The matching npm scripts (`npm run dev` and so on) work too.

## Add a trip

1. Copy `src/lib/trips/_template.ts` to `src/lib/trips/<slug>.ts`.
2. Set the `slug` and fill in the days and stops. The fields are described in `src/lib/trips/types.ts`.

The trip then appears on the home page and at `/trips/<slug>/`. Link to one day with `#day-2`, or to every day with `#all`.

`highlights` are the "What to see" points. `photos` live in `static/photos/<slug>/`; use public domain or CC0 pictures, or CC BY and CC BY-SA ones with their `licence`, resized to about 1200 px. Record who took each and where it came from; the site shows the credit and links to the licence.

Give each stop `facts` (the short "at a glance" list) and a `guide`: what a guide would say, as sections with a `title` and a `text`. Put modern photos first, since the first one is what people compare with what they see. Then record the text:

```sh
mise run narrate
```

This reads the description, guide sections and tip aloud, but not the section titles, facts or highlights, with [Piper](https://github.com/OHF-Voice/piper1-gpl) and the `en_GB-cori-high` voice (public domain recordings), and writes the MP3s to `static/audio/` and the sentence timings to `src/lib/audio/`. Commit both. Only stops whose text changed are recorded again, and CI fails if a recording is out of date. The first run downloads the voice, about 115 MB. If a name is mispronounced, add its IPA to `scripts/pronunciation.json`.

To offer other versions of a trip, add `plans`. Each plan reuses whole days or regroups existing stops with new times, and a stop can have its own `duration` and a `travel` line saying how to get there. Plans of the same length need a `transport` each. `_hampi-plans.ts` has plans for one to four days, on foot, by bicycle, by scooter and by auto. Readers switch between them on the trip page, and `?days=2&by=auto` links to one directly.

## Closing days

Give a stop `closed` weekdays, such as `[5]` for Fridays. Its card then says so. If the reader sets the date of their first day, visits that fall on a closing day are marked, with a warning above the list.

## Pace and own stops

A trip with `rules` gets a pace switch and a "Customize stops" button, which opens a checklist of every stop. `src/lib/schedule.ts` works out times, distances, costs and warnings in the browser. `_hampi-rules.ts` holds what it needs: short visit lengths, opening hours, parking, ferries, costs and the order in which packed days add stops. A packed plan can also have its own list in `packed`, as the one-day auto plan does. Relaxed plans are shown as written until the reader changes them.

Distances are measured beforehand. After adding or moving a stop, update `scripts/route-points/<slug>.json` and run:

```sh
node scripts/measure-routes.mjs <slug>
npm test
```

## Photo recogniser

"Identify a photo" matches a picture to a stop, and often to one of its highlights, without uploading it. The browser downloads the [DINOv2-small](https://huggingface.co/facebook/dinov2-small) model (Apache 2.0, [ONNX copy](https://huggingface.co/onnx-community/dinov2-small)) and ONNX Runtime (MIT) from `static/recogniser/`, about 24 MB in all, when the first photo is chosen.

What it knows about a trip is in `src/lib/recognition/<slug>.json`; a trip without that file has no button. To teach it, list photos in `scripts/reference-photos/<slug>.json` and run:

```sh
node scripts/learn-photos.mjs <slug>
```

It learns from four cuts of each photo; the site compares the middle and the whole of the reader’s photo, so change `viewsOf` in `src/lib/recogniser.ts` and the script together. The script also prints how often each stop is recognised in photos by people it has not learned from. The reference photos are from Wikimedia Commons and are not published here; the list credits each one. Give each stop several photos, by different people.

After upgrading `onnxruntime-web`, compress its runtime again, under the new version number:

```sh
gzip -9nc node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm > static/recogniser/ort-<version>.wasm.gz
```

## Layout

```
src/lib/trips/        Trip data, one file per trip
src/lib/components/   TripPlanner, TripMap (Leaflet) and StopCard
src/routes/           Home page and /trips/[slug]
```

Map tiles come from OpenStreetMap, whose usage policy applies. For a high-traffic site, use a dedicated tile provider.

## Deployment

`.github/workflows/ci.yml` type-checks and builds every push and pull request. On `main` it also syncs `build/` to `s3://travel.tanay.tech/`, using the AWS role `github-actions-for-travel` and the repository secret `AWS_ACCOUNT_ID`.

The bucket, CloudFront distribution, DNS record and role come from the `travel` entry in `main-cloud/websites.tf` in the `personal-cloud` repository.
