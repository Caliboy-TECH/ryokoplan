Ryokoplan v296 — /go language switch fix

Upload/replace:
- go/index.html

What changed:
- /go/ now has working KR / EN / JP / 繁體 buttons.
- Main hero text, CTA buttons, explanation note, and all city descriptions change immediately.
- Selected language is saved in localStorage.
- Canonical and OG URL are aligned to https://www.ryokoplan.com/go/
- No other site files are touched.

After upload:
1. Wait for Vercel deployment.
2. Test:
   https://www.ryokoplan.com/go/
3. Tap KR / EN / JP / 繁體.
4. Text should change immediately without page refresh.
