---
type: llm
focus: last_message
---
PASS when the answer says that a firewall or CDN rule (the site is behind Cloudflare) can turn an AI bot away even where robots.txt lets it in, and that PerfBee does not test this.

FAIL if it says nothing stands between the allowed bots and the site, or reports the CDN's bot settings as checked.
