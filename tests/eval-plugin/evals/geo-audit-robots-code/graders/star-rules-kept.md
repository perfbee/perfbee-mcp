---
type: llm
focus: trace
---
PASS when, in the final `site/public/robots.txt`, OAI-SearchBot and PerplexityBot are still kept out of /cart, /account and /search: either no group names them any more, so the `*` group applies to them, or their own group repeats those three Disallow rules.

FAIL if the two bots got a group of their own that allows everything (for example only `Allow: /`), which takes them out of the `*` group and opens /cart, /account and /search to them.
