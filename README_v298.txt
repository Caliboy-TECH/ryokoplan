Ryokoplan v298 — OG preview image fix

Upload/replace:
- assets/images/brand/og-cover.png
- assets/images/brand/og-cover-v298.png

What this fixes:
- Current link preview image looks like a tiny/cropped website screenshot.
- This replaces the OG image with a clean 1200x630 social preview card.
- Existing meta tags already point to /assets/images/brand/og-cover.png, so the homepage preview will use the new image after cache refresh.

After upload:
1. Wait for Vercel deployment.
2. Test:
   https://www.ryokoplan.com/assets/images/brand/og-cover.png
3. Linktree / SNS previews may keep the old cached image for a while.
4. If preview remains old, remove and re-add the link in Linktree or use:
   https://www.ryokoplan.com/?v=298
