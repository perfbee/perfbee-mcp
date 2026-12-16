# PerfBee for Claude

PerfBee crawls the sites in your PerfBee account and finds broken links, page SEO issues and AI readiness issues, each
with the HTML element it sits in. This plugin connects Claude to PerfBee and adds nine skills, so you ask for the result
instead of naming tools. In a chat with no code to edit, the skills give each change and where it is made in your
platform; in Claude Code, they make it in the code.

## What it adds

- The PerfBee connector, a remote MCP server that the plugin sets up for you. You sign in with your PerfBee account
  the first time a tool runs. A free PerfBee account works, and crawls use its credits.
- `perfbee-seo-audit`: crawls a site and reports what to fix first, by page template.
- `perfbee-geo-audit`: reads which AI bots robots.txt lets in, by what each bot does, lists the pages AI answers
  cannot quote and why, and checks the structured data and the Organization markup.
- `perfbee-fix-recheck`: takes one fix to the file that renders it, then checks the live pages after you deploy.
- `perfbee-broken-links`: lists broken links with the pages that link to them and returns a rule file of the redirects
  you approved in PerfBee.
- `perfbee-titles-and-descriptions`: rewrites the titles, meta descriptions and H1s PerfBee flags, within the pixel
  widths a search result shows.
- `perfbee-indexing`: maps the pages kept out of search, asks which are on purpose and fixes the signals that
  contradict each other (noindex, canonicals, robots.txt, duplicates).
- `perfbee-structured-data`: compares each JSON-LD block with Google's required properties and writes the corrected
  markup from values the page shows.
- `perfbee-page-speed`: runs PageSpeed Insights on one page per template and turns the costliest audits into changes.
- `perfbee-site-migration`: plans the redirects of a relaunch or a new domain, checks the staging copy and confirms
  the launch.

## Data

The plugin connects to PerfBee only and sends nothing to any other service. What PerfBee keeps about a tool call is
in the "Your data" section of the [repository README](https://github.com/perfbee/perfbee-mcp#your-data).

## More

The full guide, with the tool list, limits and privacy notes, is in the
[repository README](https://github.com/perfbee/perfbee-mcp#readme) and at [perfbee.com/mcp](https://perfbee.com/mcp).
Support: [perfbee.com/contact](https://perfbee.com/contact).
