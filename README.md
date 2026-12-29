# Genetic Variant Lookup

Browser-based gene and SNP lookup with genotype comparison, gene browsing, and bulk report parsing.

## Run locally

Requires Node.js 22 or later. From this folder, build and serve the static files:

```powershell
node tools/build-static-site.mjs
python -m http.server 8000 --directory dist
```

Open `http://localhost:8000/`. Keep the server running while using the site. JavaScript is required.
