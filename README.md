# the-ranjan.dev

Personal site of Alok Ranjan. Plain HTML and CSS, no build step, no JavaScript. Built by AI (Claude) from a single prompt.

| File | Purpose |
| --- | --- |
| `index.html` | The whole site (CSS inlined) |
| `llms.txt` | Plain-text summary for AI agents |
| `robots.txt` | Allows all crawlers, including AI bots |
| `sitemap.xml` | For search engines |
| `404.html` | Not-found page |

Preview locally:

    python3 -m http.server 8000

Deploy: upload the folder as-is to any static host (GitHub Pages, Cloudflare Pages, Netlify). No build command; output directory is the repo root.
