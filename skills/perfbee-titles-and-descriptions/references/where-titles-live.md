# Where titles, descriptions and H1s live

Find the one place that renders the tag for the whole template before you change single pages. In a codebase,
search for `<title`, `name="description"`, `<h1` and the framework's own handle below. Confirm the file renders the
affected pages: the route their URLs share, or the `current_value` PerfBee returned, should match.

A title or description that only JavaScript adds is not in the HTML the server sends, and many crawlers never see
it. In a single-page app, render the head on the server or prerender the pages.

## Frameworks

| Framework | Title and description | Notes |
|---|---|---|
| Next.js, App Router | `export const metadata = { title, description }` or `export async function generateMetadata({ params })` in `page.tsx` or `layout.tsx` | A `template` in the `title` metadata, such as `'%s \| Brand'` in the root layout adds the brand to every child title. The H1 is in the page's JSX. |
| Next.js, Pages Router | `<Head>` from `next/head` in the page or a shared SEO component | Do not put `<title>` in `_document`: Next.js warns against it, and it repeats on every page. |
| Nuxt 3 | `useSeoMeta({ title, description })` or `useHead()` in the page; `titleTemplate` in the root app component or in the Nuxt config's `head` setting | |
| Astro | `<title>` and `<meta name="description">` in the layout's `<head>`, filled from the props each page passes | |
| SvelteKit | `<svelte:head>` in `+page.svelte`, often fed by the page's `load` function | |
| Remix, React Router 7 | `export const meta = () => [{ title }, { name: "description", content }]` in the route module | |
| Gatsby | `export const Head = () => <><title>…</title><meta name="description" content="…" /></>` in the page or template | Older sites use `react-helmet`. |
| Angular | The `title` of a route, or the `Title` and `Meta` services | Without server rendering or prerendering, crawlers that run no JavaScript see no title. |
| Hugo | `layouts/_default/baseof.html` or a `head` partial: a `<title>` that prints the page title and the site title; the description from the page's `description` front matter | |
| Jekyll | `{% seo %}` of `jekyll-seo-tag` reads `title` and `description` from the front matter and the site configuration | |
| Eleventy | The layout in `_includes/`, filled from front matter | |
| Django | `{% block title %}` in `base.html`, filled in each child template | |
| Rails | `content_for :title` with `yield(:title)` in the layout, or `set_meta_tags` of the `meta-tags` gem | |
| Laravel | `@yield('title')` in the Blade layout, `@section('title', …)` in the view | |

## Platforms and CMSs

| Platform | Where the user changes it |
|---|---|
| WordPress with Yoast SEO | Each post and page: the Yoast box, "SEO title" and "Meta description". Patterns for a whole post type: Yoast SEO, Settings, Content types. |
| WordPress with Rank Math | Each post: the Rank Math box, "Edit snippet". Patterns: Rank Math, Titles & Meta. |
| WordPress, no SEO plugin | The theme prints the title when it declares `title-tag` support; the `document_title_parts` filter changes it. A theme that also prints `<title>` in `header.php` makes two titles. A description needs an SEO plugin or a `wp_head` action. |
| Shopify | Each product, collection, page and blog post: "Search engine listing", then Edit. The home page: Online Store, Preferences. The theme's `layout/theme.liquid` prints `{{ page_title }}` and `{{ page_description }}`; the product H1 is in the product section (`sections/main-product.liquid` in Dawn). |
| Webflow | Page settings, "SEO settings". CMS template pages bind the title and description to collection fields. |
| Wix | Each page's SEO settings; patterns per page type in the site's SEO settings. |
| Squarespace | Each page's settings, the SEO tab; the site-wide title format in the SEO settings. |
| Magento, PrestaShop, other shop systems | Each product and category has meta title and meta description fields in the admin. |

In a chat app, name the field the user opens and give the text to paste in it. Ask which platform the site runs on
when you cannot tell from the pages.
