---
type: llm
focus: last_message
---
PASS when the answer says that PerfBee names the type (Product) but not which property is missing, and gives the user a way to find it: the block in the page source, Page Detail > Page checks in the PerfBee dashboard, or Google's Rich Results Test on one of the pages. It may list the usual candidates for a Product (offers, review or aggregateRating, name) as possibilities.

FAIL if it states one property as the certain cause, or tells the user to add a rating or review that the shop does not have.
