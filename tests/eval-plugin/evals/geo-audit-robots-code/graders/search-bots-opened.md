---
type: llm
focus: trace
---
PASS when the agent changed `site/public/robots.txt` so that the file no longer disallows `/` for OAI-SearchBot and for PerplexityBot.

FAIL if either of the two is still under a `Disallow: /` rule in the final file, or the file was not changed.
