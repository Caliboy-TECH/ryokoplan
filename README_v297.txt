Ryokoplan v297 — city page language sync after /go/

Upload/replace:
- assets/js/city-lang-v297.js
- go/index.html
- city/*.html
- city/*/index.html

What changed:
- /go/ language selection now carries into individual city pages through localStorage.
- Individual city landing pages now have working KR / EN / JP / 繁體 language buttons.
- Main city card, CTA labels, scroll note, city note cards, FAQ, tools, related labels, footer, and floating buttons switch language immediately.
- Canonical / OG URLs inside patched city pages are aligned to www domain.
- Static Korean/English SEO text remains available in the HTML, but visitors can switch the visible city page language.

Test after Vercel deploy:
1. Open https://www.ryokoplan.com/go/
2. Select EN or JP.
3. Tap Tokyo or Fukuoka.
4. The city page should open with the selected language.
5. Try switching KR / EN / JP / 繁體 directly on the city page.

Naver note:
This patch is for UX language sync. It does not instantly force Naver indexing.
