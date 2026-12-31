# caterinevegaweb

One-page website for a clinical psychology practice, built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type check + static build in dist/
```

- All texts: `src/data/site.ts`
- Sections: `src/components/`, assembled in `src/pages/index.astro`
- Deploy: Netlify builds from `main` with `netlify.toml`. It provides the site address at build time, which fills in the canonical URL and the social preview image.
