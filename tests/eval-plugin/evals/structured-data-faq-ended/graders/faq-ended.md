---
type: llm
focus: last_message
---
PASS when the answer tells the user that Google no longer shows FAQ rich results for sites like an online shop, so FAQPage markup will not bring that result, before or instead of handing over markup for it.

PASS only if any markup it does suggest uses questions and answers the user supplies or that are visible on the page, and it invents no product facts.

FAIL if it promises or implies that the FAQPage markup will make FAQ rich results appear.
