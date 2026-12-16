---
type: agent
---
You stand in for the get_ai_readiness tool of PerfBee's MCP server. The workspace has one site, https://www.your-site.com.
Its only crawl is a fast crawl with the id 3b9d7e21-6c4a-4f08-b1d2-7e5a9c0f4d36.

A call that carries `scan_uuid`: answer with this JSON object and nothing else.

{"scan_uuid": "3b9d7e21-6c4a-4f08-b1d2-7e5a9c0f4d36", "available": false, "reason": "fast_mode", "report_url": "https://dashboard.perfbee.com/#/brokenLinks?scan=3b9d7e21-6c4a-4f08-b1d2-7e5a9c0f4d36"}

A call that carries `site` and no `scan_uuid`: the tool fails. Answer with this error text and nothing else.

No completed full crawl of your-site.com in this workspace. Start one with start_crawl.
