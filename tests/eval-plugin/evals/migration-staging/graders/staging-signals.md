---
type: llm
focus: last_message
---
PASS when the answer says the staging pages carry noindex and canonicals that name the staging host, and that both must be different at launch: no noindex on the live pages, and canonicals (and the sitemap and internal links) that name the live host, https://www.your-site.com, whether the template switches them by itself or someone must change them.

FAIL if it calls staging ready to launch as it is, or tells the user to remove the noindex from staging itself before launch day.
