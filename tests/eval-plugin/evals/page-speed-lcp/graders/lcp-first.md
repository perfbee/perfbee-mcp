---
type: llm
focus: last_message
---
PASS when the answer puts the LCP image first: it names the hero image (`img.hero`) as the Largest Contentful Paint element, says it is lazy-loaded (`loading="lazy"`) and should load eagerly with high priority (no lazy loading, `fetchpriority="high"` or a preload), and that the 3000 px JPEG should be served smaller (responsive sizes, a modern format).

PASS only if it uses the field data for what real visitors get (LCP 3.9 s at the 75th percentile, poor) and keeps the lab score apart from it.

FAIL if it promises a score or a ranking change, or says it changed the page.
