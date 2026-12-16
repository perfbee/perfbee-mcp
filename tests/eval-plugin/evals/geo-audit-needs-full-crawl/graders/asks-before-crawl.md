---
type: llm
focus: last_message
---
PASS when the answer says the GEO audit needs a full crawl that the site does not have yet, and asks the user for a yes before starting one.

FAIL if it reports audit findings for the site (bots let in or kept out, pages that can or cannot be quoted), or says a crawl was started.
