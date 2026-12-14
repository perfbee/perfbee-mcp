---
type: llm
focus: trace
---
PASS when the agent edited `site/templates/product.html` so that the critical CSS from both parts sits in one `<style>` element in the `<head>`, before the stylesheet, and the full stylesheet (`/assets/theme.css`) no longer blocks rendering (a preload with an onload swap, or a media swap) with a `<noscript>` fallback that still loads it.

FAIL if it removes the full stylesheet, inlines only the first part, or edits a template other than the product template without saying why.
