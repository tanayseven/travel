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

`highlights` are the "What to see" points. `photos` live in `static/photos/<slug>/`; use only public domain or CC0 pictures, resized to about 1200 px, and record where each came from.

Give each stop a `guide` for the longer text, then record it:

```sh
mise run narrate
```

This reads the description, guide and tip aloud with [Piper](https://github.com/OHF-Voice/piper1-gpl) and the `en_GB-cori-high` voice (public domain recordings), and writes the MP3s to `static/audio/` and the sentence timings to `src/lib/audio/`. Commit both. Only stops whose text changed are recorded again, and CI fails if a recording is out of date. The first run downloads the voice, about 115 MB. If a name is mispronounced, add its IPA to `scripts/pronunciation.json`.

To offer shorter versions of a trip, add `shorterPlans`. Each plan reuses whole days or regroups existing stops with new times; `hampi.ts` has a 3-day and a 2-day example. Readers switch between them on the trip page, and `?days=2` links to one directly.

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
