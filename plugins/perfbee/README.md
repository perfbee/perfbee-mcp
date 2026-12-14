# PerfBee for Claude

PerfBee crawls the sites in your PerfBee account and finds broken links, page SEO issues and AI readiness issues, each
with the HTML element it sits in. This plugin connects Claude to PerfBee and adds four skills, so you ask for the result
instead of naming tools.

## What it adds

- The PerfBee connector, a remote MCP server at `https://dashboard.perfbee.com/mcp`. You sign in with your PerfBee account
  the first time a tool runs. A free PerfBee account works, and crawls use its credits.
- `perfbee-seo-audit`: crawls a site and reports what to fix first, by page template.
- `perfbee-fix-recheck`: takes one fix to the file that renders it, then checks the live pages after you deploy.
- `perfbee-broken-links`: lists broken links with the pages that link to them and returns a rule file of the redirects
  you approved in PerfBee.
- The DataForSEO connector, a remote MCP server at `https://mcp.dataforseo.com/v3/mcp`. Only `perfbee-fix-what-ranks`
  uses it. It stays unused until you sign in with your own DataForSEO account, and its calls are paid from your
  DataForSEO balance.
- `perfbee-fix-what-ranks`: ranks the fixes by the Google traffic of the pages they touch, using DataForSEO's estimates.

## Install in Claude Code

```shell
claude plugin marketplace add perfbee/perfbee-mcp
claude plugin install perfbee@perfbee
```

## Data sent to other services

Only `perfbee-fix-what-ranks` sends data to a service other than PerfBee. It asks you for the domain, then sends that
domain, the country and language of your market, and the address of a single page when it looks up that page's keywords
to DataForSEO, through the DataForSEO connector listed above, after you sign in with your own DataForSEO account. It
uses them to read estimated traffic and rankings, and DataForSEO's own terms apply. The calls are paid from your
DataForSEO balance, and the skill says what it will look up and waits for your yes first. The other three skills use the PerfBee connector only.

## More

The full guide, with the tool list, limits and privacy notes, is in the
[repository README](https://github.com/perfbee/perfbee-mcp#readme) and at [perfbee.com/mcp](https://perfbee.com/mcp).
Support: [perfbee.com/contact](https://perfbee.com/contact).
