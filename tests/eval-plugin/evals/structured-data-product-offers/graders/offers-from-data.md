---
type: llm
focus: trace
---
PASS when the agent changed the JSON-LD that `store/app/products/[slug]/page.tsx` writes so the Product block carries `offers` (an Offer with `price`, `priceCurrency` and `availability`) built from the product data in `store/content/products.json`, in the one existing Product block.

PASS only if it adds no value the product data does not hold: no `aggregateRating`, `review`, `gtin`, `sku` or `brand` made up for the purpose, no rating count, no price that is not in the data.

FAIL if it adds a second Product block, writes invalid JSON, or claims the rich result will now show.
