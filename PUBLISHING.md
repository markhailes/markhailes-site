# markhailes.com: how to run, publish and go live

The site is built with Astro. Posts are Markdown files. Hosting is free on Cloudflare Pages.

## What's where

| You want to change | Edit this |
|---|---|
| LinkedIn, email, newsletter, photo, site title | `src/site.config.ts` |
| Posts | `src/content/posts/*.md` |
| Bookshelf | `src/data/books.ts` |
| Research stages | `src/pages/research.astro` (the `stages` list at the top) |
| Homepage text | `src/pages/index.astro` |
| Colours and fonts | `src/styles/global.css` (the `:root` block at the top) |
| Old Wix links | `public/_redirects` |
| Link-preview image | `scripts/make-og.mjs`, then run `node scripts/make-og.mjs` |

## Before going live

1. In `src/site.config.ts`, fill in `linkedin` and `email`. The contact block on the homepage stays hidden until at least one is set.
2. Add a photo: save it as `public/portrait.jpg` and set `portrait: 'portrait.jpg'`.
3. Newsletter (optional): create a free Buttondown or Kit account, copy the form "action" URL into `newsletterUrl`.
4. Check the research stages match your real DBA plan.

## Preview on your PC

Open PowerShell in `C:\Research\markhailes-site`:

```powershell
npm run dev
```

Then open http://localhost:4321. Changes appear as you save. Press Ctrl+C to stop.

## Writing a post in Obsidian

1. In Obsidian: **Open folder as vault** → `C:\Research\markhailes-site\src\content\posts`.
2. Settings → Core plugins → Templates → set the template folder to `_templates`.
3. New note → Insert template → `new-post`. Fill in `title`, `description`, `tags`.
4. The file name becomes the address: `my-post.md` → `markhailes.com/writing/my-post`. Use lowercase and hyphens.
5. Leave `draft: true` while writing. Drafts show in `npm run dev` but are never published.
6. Set `featured: true` on one post to put it in the big card on the homepage.

## One-time setup to go live (about an hour)

### 1. Put the code on GitHub

1. Create a free GitHub account and a **private** repository called `markhailes-site` (no README).
2. In PowerShell in the project folder (replace the name, email and URL with your own):

```powershell
git init -b main
git config user.name "Your Name"
git config user.email "you@example.com"
git add .
git commit -m "New site"
git remote add origin https://github.com/YOUR-USERNAME/markhailes-site.git
git push -u origin main
```

### 2. Connect Cloudflare Pages

1. Create a free Cloudflare account → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → pick the repo.
2. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
3. Environment variable: `NODE_VERSION` = `22`. (Astro 7 needs Node 22.23 or newer. If the build complains, set it to `24`.)
4. Deploy. You get a test address like `markhailes-site.pages.dev`. Check everything there first.

### 3. Point markhailes.com at the new site

Do this only after the `.pages.dev` site looks right. Keep the Wix site running until then.

1. In Cloudflare Pages → your project → **Custom domains** → add `www.markhailes.com` and `markhailes.com`.
2. Cloudflare shows the DNS records to add. Where you add them depends on where the domain is registered:
   - **Domain bought through Wix:** Wix → Domains → Manage DNS records. Add the records Cloudflare shows. You can also transfer the domain out of Wix later.
   - **Domain at another registrar:** easiest is to move the domain's nameservers to Cloudflare, then Cloudflare sets everything up.
3. Wait for HTTPS to show as active (minutes to a few hours).
4. Only then cancel the Wix premium plan, and disconnect the domain inside Wix first.

### 4. Tell Google

1. Go to Google Search Console, add `markhailes.com`, verify (Cloudflare can do it in one click).
2. Submit the sitemap: `https://www.markhailes.com/sitemap-index.xml`.
3. The redirects in `public/_redirects` send old Wix links (`/post/...`, `/blog`, `/about`, `/blank`) to the new pages, so existing Google results and LinkedIn shares keep working.

## Publishing after setup

Write or edit, then:

```powershell
git add .
git commit -m "New post: short title"
git push
```

Cloudflare rebuilds and the change is live in about a minute.
