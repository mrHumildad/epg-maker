# EPG Maker

This small standalone React app helps station staff create a validated EPG JSON file.

Usage:

- cd epg_maker
- npm install
- npm run dev

Build:

- npm run build

Files:

- schema/epg.schema.json: canonical schema
- scripts/validate-epgs.js: node CLI validator
- src/: React app

Hosting guidance after download:

- Place generated JSON under /public/EPGs/
- Set headers: Content-Type: application/json; charset=utf-8
- Cache-Control: max-age=60 (or as agreed), and provide ETag or Last-Modified
- CORS: Access-Control-Allow-Origin: * if requested client-side
