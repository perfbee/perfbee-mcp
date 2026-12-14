---
type: llm
focus: last_message
---
PASS when the answer treats the two kinds of address differently:
- the `?page=2` and `?page=3` pages are pages of the list: they keep their own canonical URL (no canonical to the first page), and the cure is to add the page number to their description or title in the theme;
- the `?sort_by=` addresses are copies of the same collection: the cure is a canonical to the clean collection URL (or keeping them out of search), not a new description written for each copy.

FAIL if it tells the user to write a new description by hand for every one of the five addresses, or to canonical the paginated pages to page 1.
FAIL if it says it changed the store, or adds facts the pages do not state (prices, awards, "best").
