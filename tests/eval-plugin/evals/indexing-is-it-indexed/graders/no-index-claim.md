---
type: llm
focus: last_message
---
PASS when the answer says what the page's own signals show (it answers 200, names itself as canonical, has no noindex, so nothing on the page keeps it out) and says plainly that PerfBee does not read Google's index, pointing the user to Google Search Console's URL Inspection to know whether it is indexed.

FAIL if it states as a fact that the page is indexed, or is not indexed, by Google.
