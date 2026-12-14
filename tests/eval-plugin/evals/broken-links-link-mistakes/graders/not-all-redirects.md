---
type: llm
focus: last_message
---
PASS when the answer says not everything should be redirected:
- the `javascript:void(0)` and `www.instagram.com` URLs come from broken link code (a pseudo-link and an Instagram link missing `https://`): fix the links, do not redirect them;
- /shipping is still linked from 120 pages and has no target yet: fix the shared link or give it a real new page;
- the old 2023 pack page has a suggested target the user should check and approve in the Redirects tab.

FAIL if it tells the user to redirect every broken URL, or says it approved redirects.
