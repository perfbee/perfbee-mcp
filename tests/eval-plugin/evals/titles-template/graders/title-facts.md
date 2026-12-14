---
type: llm
focus: trace
---
PASS when every new title uses only facts that page's entry in `shop-app/content/pages.json` states (any of them will do: what the shop sells, who it is for, the repair workshop and what it repairs, what can be rented and for how long).

FAIL if a new title adds a fact the page does not state: a price, a number, a year, an award, "best", "official", a warranty, free delivery, or a promise such as "fast" or "same-day" repairs (the repairs page says 5 to 10 working days). The page's own heading and body words, reworded, are not new facts.
