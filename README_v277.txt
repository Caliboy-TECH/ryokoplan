Ryokoplan v277 patch

Replace:
- assets/js/share-save-v232.js

Fix:
- PDF button was printing the entire webpage (home hero, form, top bar, bottom dock, and duplicated content).
- Now it opens a clean PDF/print window containing only the generated result/travel note.
- Removes nav, buttons, bottom dock, and page UI from the PDF output.
- Keeps existing share/save/local keep and planner depth note behavior.

Test:
1. Generate a route.
2. Click PDF.
3. A clean print window should open.
4. Save/Print PDF from that window.
