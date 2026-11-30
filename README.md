# cloudploy-matrix-monorepo

CloudPloy test fixture: a monorepo whose app lives in `apps/web`. The repository root has no
`package.json`, so it deploys only with the root directory set to `apps/web`.

- `build.js` writes `built.txt` (`default` from `npm run build`, or the argument it was given).
- `server.js` listens on `--port` when given, else `PORT`. `/healthz` answers 200.
- `GET /` shows the build marker, start arguments and the files in `/data` (the volume).
- `POST /keep` appends a line to `/data/keep.txt`.
- `worker.js` appends a line to `/data/worker.txt` every 15 seconds.
