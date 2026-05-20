Ryokoplan v284 patch

Upload/replace:
- vercel.json
- sitemap.xml
- robots.txt
- all files under city/

Important:
This patch includes BOTH:
- city/fukuoka/index.html for /city/fukuoka/
- city/fukuoka.html for /city/fukuoka and /city/fukuoka.html compatibility

Why:
Vercel cleanUrls can prefer /city/fukuoka.html for /city/fukuoka.
The previous SNS landing only had /city/fukuoka/index.html, so different URL forms could show a blank/old page.

Test:
- https://ryokoplan.com/city/fukuoka
- https://ryokoplan.com/city/fukuoka/
- https://ryokoplan.com/city/fukuoka.html

All three should now show the same styled Fukuoka SNS landing page.
