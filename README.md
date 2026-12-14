<p align="center">
  <img src="assets/perfbee-logo.png" alt="PerfBee" width="96" height="96">
</p>

# PerfBee MCP server

[![PerfBee MCP connector](https://glama.ai/mcp/connectors/com.perfbee/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.perfbee/mcp)

Ask your AI assistant to crawl your site and explain what is broken. The PerfBee MCP server gives Claude, ChatGPT,
Claude Code, Gemini CLI and Cursor the crawls of the sites in your [PerfBee](https://perfbee.com) account: broken
links, SEO and AI readiness issues, each with the HTML element it sits in and a short fix.

| | |
|---|---|
| Server URL | `https://dashboard.perfbee.com/mcp` |
| Transport | Streamable HTTP |
| Sign-in | OAuth (Claude, Claude Code, ChatGPT) or a PerfBee API key |
| Registry name | `com.perfbee/mcp` ([official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=com.perfbee/mcp)) |

PerfBee runs the server for you. You add its URL to your AI app and sign in; you never run a server yourself. This
repository holds the documentation, the client configuration and nine [agent skills](#skills), not server code. It
is also a Claude Code plugin and a Gemini CLI extension.

You need a PerfBee account, and a free one works:
[create one](https://dashboard.perfbee.com/login?from=github&mode=signup&utm_source=github&utm_medium=readme).

Crawls, speed tests and Critical CSS use your PerfBee credits; reading results is free.

## Connect

### Claude

PerfBee is in Claude's connector directory.

1. In Claude, open **Customize > Connectors** and choose **+** next to Connectors.
2. Find **PerfBee** in the list and choose **Connect**.
3. Sign in to PerfBee and choose **Allow**.

On the PerfBee page you also decide whether Claude may start crawls. Without that, it can only read your sites and
reports. On a Claude Team or Enterprise plan, an owner of your Claude organization adds PerfBee first, under
**Organization settings > Connectors**.

### ChatGPT

PerfBee is in ChatGPT's plugin directory.

1. In ChatGPT, open **Plugins** in the sidebar and search for **PerfBee**.
2. Open PerfBee and choose **Install plugin**. If ChatGPT shows **Connect**, choose it.
3. Sign in to PerfBee and choose **Allow**.

In a chat, type `@` and choose PerfBee. In a ChatGPT workspace, an admin installs PerfBee first, under
**Workspace settings > Plugins**.

### Claude Code

Install the plugin. It adds the PerfBee server and eight of the [skills](#skills):

```shell
claude plugin marketplace add perfbee/perfbee-mcp
claude plugin install perfbee@perfbee
```

Then run `/mcp` in Claude Code and choose PerfBee to sign in.

To add the server alone, without the skills:

```shell
claude mcp add --transport http perfbee https://dashboard.perfbee.com/mcp
```

### Gemini CLI

Install the extension. It adds the PerfBee server and all nine [skills](#skills), and it asks for a PerfBee API
key: create one in the PerfBee dashboard under **Settings > API keys**.

```shell
gemini extensions install https://github.com/perfbee/perfbee-mcp
```

### Cursor and other clients

Clients that cannot sign in with OAuth, such as Cursor, use an API key. Create one in the PerfBee dashboard under
**Settings > API keys**. It is shown once. Keep it in an environment variable, not in a file you commit.

Cursor (`mcp.json`):

```json
{
  "mcpServers": {
    "perfbee": {
      "url": "https://dashboard.perfbee.com/mcp",
      "headers": { "Authorization": "Bearer ${env:PERFBEE_API_KEY}" }
    }
  }
}
```

Claude Code with an API key:

```shell
claude mcp add --transport http perfbee https://dashboard.perfbee.com/mcp \
  --header "Authorization: Bearer ${PERFBEE_API_KEY}"
```

Other MCP clients connect to the same URL over Streamable HTTP, with the header `Authorization: Bearer` followed by
the key.

## Tools

| Tool | What it does | Credits |
|---|---|---|
| `list_sites` | Your sites in My Sites, each with its latest crawl and schedule, and the credits left this month. | No |
| `start_crawl` | Starts a crawl of a site: a full crawl of up to 100 pages unless the app asks for another size, at most 500. A site that is not in My Sites yet is added first. Returns at once. | Yes, per page checked |
| `get_scan_status` | The progress or result of a crawl: pages and links checked, broken and not-checked counts, credits charged. | No |
| `get_scan_issues` | Broken links and resources with the page and HTML element they sit in, page SEO issues and AI readiness issues, each with a short fix. | No |
| `get_ai_readiness` | The AI Readiness report of a full crawl: which AI crawlers robots.txt lets in, and the page issues that make pages hard for AI search engines to read. | No |
| `get_fixes` | What to fix first on a site: each issue grouped by page template, so one template change fixes every page built from it, with why it ranks there and how to fix it. | No |
| `get_fix_pages` | Where one fix goes: the pages, the HTML element to change and what each page has there today. | No |
| `check_fix` | Reads the pages of one fix again after you change the code, to see whether it is fixed. Returns at once. | Yes, per page checked |
| `find_pages` | Searches the page list of your latest crawls by status, issue, folder or text in the URL, or shows the pages that link to one URL. | No |
| `recheck_url` | Checks one URL of your site now: status code, redirects, title, description, H1 and canonical, and whether it still links to a URL. Saves nothing. | No |
| `compare_crawls` | What changed since the previous crawl of the site: new and fixed broken links, and after a detailed crawl, new, gone and changed pages. | No |
| `test_page_speed` | Runs Google PageSpeed Insights on one page, mobile and desktop: the score, LCP, CLS and TBT, real-user Core Web Vitals when Chrome has them, the LCP element and the audits that cost the most. A test from the last 30 minutes is read again free. | Yes, per page checked |
| `get_redirect_map` | The pages that answer 404 or 410 in your latest crawls, most linked first, each with a suggested new URL, and the broken URLs that come from link code. Returns the redirects you approved in PerfBee as an Apache, Nginx, Cloudflare or Shopify rule file. | No |
| `get_critical_css` | Extracts the CSS the first screen of one page needs on mobile and desktop, merged, to inline in the head. One from the last 24 hours is read again free. | Yes, per page checked |

A crawl started by an AI app is an ordinary PerfBee crawl. It shows in your dashboard with its full report, and it is
charged the way a crawl you start yourself is. Pages a site refuses are counted as not checked and are not charged.

In a coding agent, PerfBee can find a fix, show the element to change and check it after you deploy. Ask: *"Get the open fixes for your-site.com from PerfBee,
find each one in this code and fix it. After I deploy, run check_fix."*

## Skills

Nine agent skills are in this repository. The first eight come with the Claude Code plugin; all nine come with the
Gemini CLI extension. Each one is a set of steps your AI assistant follows with the tools above, so you ask once
instead of naming the tools yourself. In a chat app with no code to edit, the skills give you each change and where it
is made in your platform; in a coding agent, they make it in the code.

| Skill | Ask for | What your assistant does |
|---|---|---|
| `perfbee-seo-audit` | "Run an SEO audit of your-site.com" | Crawls the site and reports what to fix first, by page template, with broken links and AI Readiness. |
| `perfbee-fix-recheck` | "Fix the first PerfBee issue in this code" | Takes one fix from the list to the file that renders it, then checks the live pages after you deploy. |
| `perfbee-broken-links` | "Find the broken links on your-site.com" | Lists broken links and 404 pages with the pages that link to them, tells links to correct from pages to redirect, and returns a rule file of the redirects you approved in PerfBee. |
| `perfbee-titles-and-descriptions` | "Fix the titles PerfBee flags on your-site.com" | Rewrites missing, duplicated, short or cut-off titles, meta descriptions and H1s from what each page offers, within the pixel widths a search result shows, in the template that renders them. |
| `perfbee-indexing` | "Why are pages of your-site.com not indexed?" | Maps the pages kept out of search and why, asks which are on purpose, then fixes the signals that contradict each other: noindex, canonicals, robots.txt, duplicates, orphan pages. |
| `perfbee-structured-data` | "Fix the schema markup errors on your-site.com" | Compares each JSON-LD block with the properties Google documents for its rich result and writes the corrected markup from values the page shows. |
| `perfbee-page-speed` | "Why is the product page of your-site.com slow?" | Runs PageSpeed Insights on one page per template, reads the real-user Core Web Vitals and the costliest audits, and turns them into changes; can extract Critical CSS. |
| `perfbee-site-migration` | "We are moving your-site.com to a new platform" | Records the old site, builds the old-to-new redirect sheet, checks the staging copy, spot-checks the redirects on launch day and finds what broke after it. |
| `perfbee-fix-what-ranks` | "Fix what costs your-site.com traffic first" | Takes each page's estimated Google traffic and rankings from [DataForSEO](https://dataforseo.com), ranks PerfBee's fixes by the traffic of the pages they touch, makes the top fixes in the code on a branch and checks them on the live site. Needs the DataForSEO MCP server as well. |

The skills are plain `SKILL.md` files. Their source is the Claude Code plugin in
[`plugins/perfbee/skills/`](plugins/perfbee/skills/); [`skills/`](skills/), which the Gemini CLI extension reads, is a
copy made by `scripts/sync-skills.sh`, and a check on every pull request keeps the two the same.
`perfbee-fix-what-ranks` needs a DataForSEO account, so it lives only in `skills/` and is not in the plugin. To add the
skills to another agent that reads that format:

```shell
npx skills add perfbee/perfbee-mcp
```

The skills call the PerfBee tools, so connect the server first, as above. `perfbee-fix-what-ranks` also calls
DataForSEO: add its server with `claude mcp add --transport http dataforseo https://mcp.dataforseo.com/v3/mcp`
and sign in with `/mcp`. Its calls are paid from your DataForSEO balance, a few cents a run. A crawl or a fix check
uses your PerfBee credits, and so do a speed test and a Critical CSS extraction. Unless you asked for it yourself,
the skills say what it will check and wait for your yes before they start one.

The skills have test cases in [`tests/eval-plugin/evals/`](tests/eval-plugin/evals/): a prompt, PerfBee's answers
as fixed sample data (no account or credits needed) and the checks each answer must pass. `tests/eval-plugin` is a
copy of the plugin for tests only: it links to the plugin's skills, so the plugin itself ships without the test files.
Run them with Claude Code:

```shell
claude plugin eval tests/eval-plugin --scaffold --allow-tools Edit Write --judge-model sonnet
```

## Limits

- At most 500 pages per crawl. Larger crawls run from the dashboard.
- 10 crawls a day per connected app or API key, 20 a day per workspace, and 2 running at the same time.
- 60 tool calls a minute per connected app or API key.
- `recheck_url` checks at most 10 URLs a minute and 200 a day per workspace.
- A crawl needs enough credits for all the pages it may check before it starts.

## Your data

- An app you connect acts for your workspace with your role. If you are a viewer, it can only read.
- The results of the tools you call go to the AI app and its provider, under your own agreement with them.
- The skill `perfbee-fix-what-ranks` also sends the domain you give it, your market and single page addresses to
  DataForSEO, through the DataForSEO server you connect yourself. The other skills use the PerfBee connector only.
- PerfBee stores a hash of each API key and sign-in token, never the key itself. For each call it logs the time, the
  tool and whether it worked, not the conversation.
- Disconnecting an app or revoking a key in **Settings > API keys** stops it at once.

Details: [perfbee.com/mcp](https://perfbee.com/mcp), [Privacy Policy](https://perfbee.com/privacy-policy) and
[Terms of Service](https://perfbee.com/terms-of-service).

## Support

Questions about the MCP server: support@perfbee.com.

The documentation and configuration in this repository are under the MIT License. The PerfBee service itself is
governed by its Terms of Service.
