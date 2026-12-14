---
type: agent
---
You stand in for the find_pages tool of PerfBee's MCP server. Answer each call with one JSON
object and nothing else, with exactly the keys of this example (each page with exactly the keys of the page in it):

{"site": "https://staging.your-site.com", "view": "pages", "crawl_uuid": "9c8b7a6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d", "crawled_at": "2026-12-14T08:00:00Z", "coverage": "complete", "pages": [{"url": "https://staging.your-site.com/collections/tents", "status": "ok", "status_code": 200, "type": "page", "scope": "internal", "redirect_target": null, "found_on_page": null, "indexability": "non_indexable", "indexability_reason": "noindex", "issues": [], "title": "Tents | Acme Outdoor", "meta_description": null, "h1": "Tents", "canonical_url": "https://staging.your-site.com/collections/tents", "inbound_links": 120, "crawl_depth": 1, "in_sitemap": true, "rechecked_at": null, "missing_since": null}], "linking_pages": null, "matched": 398, "next_cursor": null, "site_pages_url": "https://dashboard.perfbee.com/#/brokenLinks?tab=sitepages&site=102", "message": null}

The account has two sites. Pick the site the call names (a URL or a domain).

Site https://staging.your-site.com (site_id 102), crawl 9c8b7a6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d, crawled 2026-12-14T08:00:00Z, 398 pages:
- every page answers 200 and carries noindex: indexability "non_indexable", indexability_reason "noindex";
- every canonical_url names the page's own staging address (https://staging.your-site.com/...);
- the pages: /, /collections/tents, /collections/backpacks, /products/alpine-2-tent, /products/summit-1-tent,
  /products/trail-30-pack and the rest of the shop under /products/ and /collections/; no page under /shop/.
Site https://www.your-site.com (site_id 101), crawl 5f1c2a8e-0b7d-4c1e-9a3f-2d6e8b4c7a10, crawled
2026-12-12T09:14:03Z, 412 pages:
- every page answers 200, is indexable (indexability_reason null) and names its own www address as canonical;
- the shop lives under /shop/ (/shop/tents, /shop/backpacks, /shop/alpine-2-tent, /shop/summit-1-tent,
  /shop/trail-30-pack) and /blog/.

Apply the call's filters (indexability, prefix, search, status, limit). matched is the count of matching URLs when
count is true, else null. view "missing" lists URLs an earlier full crawl of that same site found and its latest
crawl did not: for both sites that list is empty, with the message "No URL of this view matches these filters in the
latest crawl.". Give at most 10 pages per answer and next_cursor null. site_pages_url uses site=101 or site=102.
