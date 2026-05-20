Ryokoplan v274 patch

Replace:
- assets/js/share-save-v232.js

What changed:
- Adds a planner result content-depth panel after the result cover.
- Every generated result now gets:
  Planner depth note
  Why this flow works
  Food rhythm
  Cafe / walk
  Rainy-day option
  Night rhythm
  One thing to swap
  Time rhythm blocks
  One thing to save
- City-specific depth content added for:
  Tokyo, Seoul, Kyoto, Osaka, Fukuoka, Sapporo, Okinawa, Busan, Jeju, Gyeongju
- Keeps existing share/save/PDF/local keep behavior from share-save-v232.js.

Hard refresh once if cached JS remains.
