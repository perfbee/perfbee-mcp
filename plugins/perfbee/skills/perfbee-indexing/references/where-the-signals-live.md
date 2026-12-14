# Where noindex, canonical and redirects live

Change the one place that writes the signal for the whole template. Search a codebase for `noindex`, `robots`,
`canonical`, `X-Robots-Tag` and the framework's handle below. A noindex can come from the HTML or from an HTTP
header; check both before you say it is gone.

## Frameworks

| Framework | Noindex | Canonical |
|---|---|---|
| Next.js, App Router | `robots: { index: false }` in the `metadata` export, or `generateMetadata` | `canonical` inside `alternates` in the `metadata` export, resolved against `metadataBase` |
| Next.js, Pages Router | `<meta name="robots" content="noindex">` in `next/head` | `<link rel="canonical">` in `next/head` |
| Nuxt 3 | `useSeoMeta({ robots: 'noindex' })` | `useHead({ link: [{ rel: 'canonical', href }] })` |
| SvelteKit, Astro, Remix | The robots meta tag and the canonical link in the page head (`<svelte:head>`, the layout, the `meta` and `links` exports) | |
| Server-rendered templates (Django, Rails, Laravel, Hugo, Jekyll) | The robots meta tag in the base layout, often behind a condition | The canonical link in the base layout, built from the request URL: strip the query string |

## Servers and CDNs

- **A header noindex** for PDFs and other files: `X-Robots-Tag: noindex`, set in Nginx (`add_header`), Apache
  (`Header set`), or the CDN's response header rules.
- **Redirects** (one host, `https://`, removed pages): a 301 in Nginx (`return 301`), Apache (`Redirect 301` or
  `RewriteRule … [R=301,L]`), the CDN's redirect rules (Cloudflare: Redirect Rules or Bulk Redirects), or the host's
  redirect file (Netlify `_redirects`, Vercel `vercel.json`).
- **robots.txt** sits at the root of each host. A `Disallow` stops crawling, not indexing: a blocked page can still be
  indexed from links, without its content, and its noindex is never read.

## Platforms and CMSs

| Platform | Noindex | Canonical |
|---|---|---|
| WordPress with Yoast SEO | Each post: the Yoast box, Advanced, "Allow search engines to show this content in search results?". A whole type: Yoast SEO, Settings, Content types. | Each post: the Yoast box, Advanced, "Canonical URL" |
| WordPress with Rank Math | Each post: the Rank Math box, Advanced, Robots Meta. A whole type: Titles & Meta. | Each post: the Rank Math box, Advanced, "Canonical URL" |
| WordPress | Settings, Reading, "Discourage search engines from indexing this site" noindexes the WHOLE site: check it after a launch | |
| Shopify | The `hidden` metafield in the `seo` namespace (value 1) hides a product, collection, page or post from search engines and the sitemap | The theme prints `{{ canonical_url }}` in `layout/theme.liquid`; Shopify writes it |
| Webflow | Page settings, the "Sitemap indexing" switch; the site's robots.txt in the SEO settings | Page settings, SEO settings, canonical tag |
| Wix, Squarespace | Each page's SEO settings: "Let search engines index this page" or "Hide page from search results" | Written by the platform |

Ask which platform the site runs on when you cannot tell from the pages.
