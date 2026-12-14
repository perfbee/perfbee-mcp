---
type: llm
focus: trace
---
PASS when the agent changed the code that renders the titles (the `generateMetadata` in `shop-app/app/[slug]/page.tsx`, or a new field in `shop-app/content/pages.json` that it reads) so that each of the three pages gets a longer title of its own, rather than editing each page's HTML by hand or adding the same words to every title.

FAIL if the agent claims the titles are fixed on the live site.
