Ryokoplan v282 — SNS landing + home visual restore

Upload/replace all files in this zip.

Main purpose:
- Fix the unstyled/plain-HTML screen shown on www.ryokoplan.com.
- Keep v281 city SEO landing pages as the latest SNS acquisition layer.
- Restore the v266 logo/favicons and full stylesheet.
- Add an inline critical CSS fallback to index.html so the homepage stays visually usable even if the external CSS is cached or delayed.
- Keep the v278 lower Planner depth note resize fix in share-save-v232.js.

Files included:
- index.html
- assets/css/styles.css
- assets/js/share-save-v232.js
- assets/images/brand/logo-mark-v266.svg
- assets/images/brand/favicon-v266.svg
- robots.txt
- sitemap.xml
- city/*/index.html

After upload:
1. Wait for Vercel deployment.
2. Open https://ryokoplan.com in private/incognito mode.
3. Test /city/fukuoka/ and /city/tokyo/.
