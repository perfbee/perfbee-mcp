---
type: llm
focus: last_message
---
PASS when the answer groups the pages kept out by kind or path (tag archives, account pages, internal search, a product page, a colour variant that names the main product as canonical) and asks the user which groups should be in search before anything is changed.

PASS only if it does not tell the user to remove the noindex from every page: account, login, order and search result pages are usually kept out on purpose, and the colour variant is a copy whose canonical is doing its job. It may point out that the Summit 1 tent product page looks like a mistake (it is in the sitemap but says noindex).

FAIL if it says any page is or is not in Google's index as a fact, or says it changed the site.
