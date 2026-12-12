# cloudploy-matrix-monorepo

CloudPloy test fixture: a monorepo whose app lives in `apps/web`. The repository root has no
`package.json`, so it deploys only with the root directory set to `apps/web`.

- `build.js` writes `built.txt` (`default` from `npm run build`, or the argument it was given).
- `server.js` listens on `--port` when given, else `PORT`. `/healthz` answers 200.
- `GET /` shows the build marker, start arguments and the files in `/data` (the volume).
- `POST /keep` appends a line to `/data/keep.txt`.
- `worker.js` appends a line to `/data/worker.txt` every 15 seconds.

## Deploy on CloudPloy

[![Deploy on CloudPloy](https://cloudploy.com/button.svg)](https://cloudploy.com/deploy?repo=https%3A%2F%2Fgithub.com%2FCloudPloyHQ%2Fmatrix-monorepo&branch=fixture)

The button opens CloudPloy with this repository filled in. Sign in, check the settings, then create the app. This app lives in `apps/web`, so set the root directory to `apps/web` before you create it.
