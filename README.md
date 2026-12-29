# Genetic Variant Lookup
<img width="1001" height="926" alt="image" src="https://github.com/user-attachments/assets/5fa6c6f7-63d9-4789-863d-5af3046a222f" />

Browser-based gene and SNP lookup with genotype comparison, gene browsing, and bulk report parsing.

## Run locally

Requires Node.js 22 or later. From this folder, build and serve the static files:

```powershell
node tools/build-static-site.mjs
python -m http.server 8000 --directory dist
```

Open `http://localhost:8000/`. Keep the server running while using the site. JavaScript is required.
