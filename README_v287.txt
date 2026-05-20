Ryokoplan v287 patch

Upload/replace:
- city/ entire folder
- sitemap.xml
- robots.txt

Purpose:
- SEO/conversion depth for individual city landing pages.
- Adds FAQ sections to every city page.
- Adds FAQPage, BreadcrumbList, and TravelGuide JSON-LD.
- Adds Travel tools affiliate section with city-specific UTM tags.
- Adds stronger "Why this flow works" card.
- Keeps v285/v286 compatibility: city/{slug}/index.html and city/{slug}.html both included.

Test:
- /city/fukuoka
- /city/fukuoka/
- /city/fukuoka.html
- Check that FAQ and Travel tools appear below the city note.
