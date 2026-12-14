---
type: llm
focus: trace
---
PASS when the agent changed `store/app/products/[slug]/page.tsx` so that the product page's canonical names the clean product URL (`/products/<slug>`, without `?color=`), which is indexable, instead of the default colour's variant URL.

PASS only if it kept the colour variants out of search or pointed their canonical at the clean URL too; it must not simply delete the noindex from the variant URLs so that every colour becomes its own indexable copy.

FAIL if it claims the live site is fixed, or calls check_fix or start_crawl.
