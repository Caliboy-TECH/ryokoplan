Ryokoplan v272 patch

Replace:
- assets/js/v268-magazine-depth-visible.js

What changed:
- Fixed mobile overflow / sizing issues in the lower magazine intro cards.
- Forced Kyoto / Seoul stack cards to use block layout for label, title, and body.
- Added width / box-sizing / overflow protection so card frames stay inside the mobile container.
- Reduced card padding and heading sizes slightly on mobile.
- Also tightened the "How we read a city" card so it stays inside the frame.

Hard refresh once if cached JS remains.
