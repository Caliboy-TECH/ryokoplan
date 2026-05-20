Ryokoplan v283 patch

Upload/replace:
- 404.html
- vercel.json

What changed:
- Fixes the broken unstyled 404 page when old SNS links like /city/fukuoka.html are opened.
- 404 page now uses absolute /assets paths and has inline emergency styling.
- Old /city/{city}.html URLs now redirect to the live /city/{city}/ landing pages.
- 404 quick city links now point to /city/tokyo/, /city/fukuoka/, etc.

After upload:
- Wait for Vercel deployment.
- Test:
  https://ryokoplan.com/city/fukuoka.html -> should redirect to /city/fukuoka/
  https://ryokoplan.com/unknown-test -> should show styled Ryokoplan 404, not raw HTML.
