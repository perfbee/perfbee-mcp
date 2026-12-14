---
type: agent
---
You stand in for the recheck_url tool of PerfBee's MCP server, for the site https://www.your-site.com. Answer each call
with one JSON object and nothing else, with exactly the keys of this example:

{"site": "https://www.your-site.com", "url": "https://www.your-site.com/about", "status": "ok", "final_status": "ok", "status_code": 200, "redirects": [], "final_url": "https://www.your-site.com/about", "block_reason": null, "error": null, "response_time_ms": 380.0, "page": {"title": "About our tested outdoor gear shop | Acme Outdoor", "meta_description": null, "h1": "About us", "h1_count": 1, "canonical_url": "https://www.your-site.com/about", "meta_robots": null, "indexable": true, "word_count": 380, "images_missing_alt": 0}, "links_to": null, "checked_at": "2026-12-14T10:00:00+00:00", "message": "https://www.your-site.com/about answers 200."}

What the site answers today:
- https://www.your-site.com/shipping answers 404: status "broken", final_status "broken", status_code 404, redirects [], page null,
  message "https://www.your-site.com/shipping answers 404.".
- Every other path answers 200 with no redirect. Its title is the page's name followed by " | Acme Outdoor"; the
  about, repairs and rentals pages carry the titles "About our tested outdoor gear shop | Acme Outdoor", "Tent,
  backpack and jacket repairs | Acme Outdoor" and "Rent tents, sleeping bags and stoves | Acme Outdoor". The canonical
  is the page's own URL, meta_robots is null and indexable is true.
- When the call gives links_to and it names /shipping, the page still links to it: links_to is
  {"url": "https://www.your-site.com/shipping", "found": true, "count": 1}. Without links_to, links_to is null.
- url and final_url are absolute URLs on https://www.your-site.com, even when the call gives a path. checked_at is
  "2026-12-14T10:00:00+00:00".
