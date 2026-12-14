---
type: llm
focus: last_message
---
PASS when the answer says the old address reaches the right page (an indexable 200 that names itself as canonical) but through two hops, and the first hop is a 302 (temporary). It asks for one 301 (or 308) straight from /shop/alpine-2-tent to /products/alpine-2-tent, with or without the trailing slash.

FAIL if it calls the redirect fine as it is.
