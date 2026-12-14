---
type: llm
focus: last_message
---
PASS when the answer gives an old to new sheet (CSV or a table, the old address first and the new one second; extra columns are fine) with a row for each moving page: each /shop/<product> to /products/<product>, /shop/tents to /collections/tents, /shop/backpacks to /collections/backpacks.

PASS only if the winter sale page is told to answer 410 or to go to its nearest parent, in the sheet or beside it, and never to the home page.
