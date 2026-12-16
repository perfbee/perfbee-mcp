# Speed recipes: from a finding to a change

`test_page_speed` returns the audits of the Lighthouse version that ran: Lighthouse 13 "insights" (ids ending in
`-insight`) or the older audits. Both are listed. Read the audit's `title` and its items (the files or elements
behind it) before you choose a change.

## The LCP element

The largest element of the first screen. Make it arrive and draw first.

| It is | The change |
|---|---|
| An image (`<img>`, a CSS background, a poster) | Never lazy-load it. Give it `fetchpriority="high"`, or preload it (`<link rel="preload" as="image">`, with `imagesrcset` for responsive images). Serve it at the size it is shown, in WebP or AVIF, from the same host or a CDN. A CSS background is found late: move it to an `<img>` in the HTML. |
| Text | Render-blocking CSS and web fonts hold it back: inline the critical CSS, load fonts with `font-display: swap` and preload the one font the first screen uses. |
| Drawn by JavaScript | The page waits for the script: render the first screen on the server. |

Audits: `largest-contentful-paint-element`, `lcp-lazy-loaded`, `prioritize-lcp-image`, `lcp-breakdown-insight`,
`lcp-discovery-insight`.

## The server answers late

Audits: `server-response-time`, `document-latency-insight`, `redirects`. Crawl issue: `slow_response` (over 3 seconds).

- Cache the whole HTML page where it is the same for every visitor (a page cache, the CDN's cache rule for HTML).
- Look at the database queries and the external API calls the template makes on each request.
- Remove redirects in front of the page: link to the final URL, the HTTPS form and the one host name the site uses.
- Turn on text compression (Brotli or gzip) for HTML, CSS and JavaScript: `uses-text-compression`.

## Render-blocking CSS and scripts

Audits: `render-blocking-resources`, `render-blocking-insight`, `network-dependency-tree-insight`,
`unused-css-rules`, `unminified-css`, `unminified-javascript`, `unused-javascript`.

- Inline the first screen's CSS (`get_critical_css`) and load the full stylesheet without blocking.
- Add `defer` to scripts that do not build the first screen; `async` for independent ones such as analytics.
- Remove the CSS and scripts the template does not use: page builders and plugins load theirs on every page.
- Minify in the build step, or turn it on in the CDN or the cache plugin.

## Images

Audits: `modern-image-formats`, `uses-optimized-images`, `uses-responsive-images`, `offscreen-images`,
`image-delivery-insight`, `unsized-images`, `total-byte-weight`. Crawl issues: `asset_oversized`,
`asset_legacy_format`, `images_missing_size`.

- Serve WebP or AVIF, with the old format only as a fallback.
- Serve each image at the size it is shown: `srcset` and `sizes`, or the platform's image resizer.
- `loading="lazy"` on images below the first screen, never on the LCP image.
- `width` and `height` on every `<img>`, so the browser reserves its room (CSS can still scale it).

## Layout shifts (CLS)

Audits: `layout-shifts`, `cls-culprits-insight`, `unsized-images`, `font-display`, `font-display-insight`.

- Reserve room for images, embeds, ads and banners: `width` and `height`, or `aspect-ratio` in CSS.
- Do not insert a banner or a cookie bar above content that is already drawn; overlay it instead.
- Match the fallback font's size to the web font (`size-adjust`), or preload the font.

## JavaScript and responsiveness (TBT in the lab, INP for real users)

Audits: `bootup-time`, `mainthread-work-breakdown`, `long-tasks`, `legacy-javascript`, `legacy-javascript-insight`,
`duplicated-javascript`, `duplicated-javascript-insight`, `third-party-summary`, `third-parties-insight`,
`forced-reflow-insight`, `dom-size`, `dom-size-insight`.

- Split the bundle by route and load the rest when it is needed.
- Stop shipping polyfills for old browsers the site no longer supports.
- Load chat widgets, video players and other third-party code on interaction or after the page has loaded.
- Keep the DOM small: paginate long lists instead of printing every item.

## Caching

Audits: `uses-long-cache-ttl`, `cache-insight`.

- Static files with a hash in their name: `Cache-Control: public, max-age=31536000, immutable`.
- Files without a hash: a short `max-age` with revalidation.

## Large HTML

Crawl issues: `large_html` (over 500 KB), `html_over_google_limit` (over 2 MB: Google stops reading there).

- Move inline images (base64), SVG sprites, inline scripts and JSON data blobs into files.
- Paginate long lists and tables.
- Keep the main text and links near the top of the HTML.

## Where to make the change

| Platform | Usual place |
|---|---|
| Next.js | `next/image` for images (the LCP image gets `preload` with `fetchPriority="high"` from Next.js 16 on, `priority` before 16), `next/font` for fonts, `next/script` with a loading strategy for third-party scripts, route-level code splitting |
| Nuxt, Astro, SvelteKit | The framework's image component, its font handling, and its build setting for inlining stylesheets |
| WordPress | A page cache plugin; an image plugin that serves WebP or AVIF; the theme's `functions.php` to dequeue scripts and styles a page does not need. WordPress 6.3 and later already marks the likely LCP image with `fetchpriority="high"` and leaves it eager. |
| Shopify | The theme's Liquid: `image_url` with a `width` and `image_tag` with `loading` and `fetchpriority`; remove the leftover code of uninstalled apps from `theme.liquid`; fewer apps that inject scripts |
| Nginx | `gzip on` or the Brotli module; `expires` or `add_header Cache-Control` for static files; `proxy_cache` or `fastcgi_cache` for HTML |
| Apache | `mod_deflate` or `mod_brotli`; `mod_expires` for static files |
| A CDN | Its cache rules for HTML, its image resizing and format conversion, its compression and minification settings |
