# Minghui Zhang

Personal site for a computer engineering student at the University of Pennsylvania. Home, project write-ups, and a resume, exported as static files.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

`npm run lint` checks the code, `npm run typecheck` checks types, and `npm run build` writes the site to `out/`.

## Deploy

A push to `main` publishes `out/` to GitHub Pages at https://minghui-i.github.io. In the repository settings, Pages source is GitHub Actions.
