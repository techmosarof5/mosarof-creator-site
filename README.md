# Mosarof Creator BD

Official personal portfolio, YouTube channel hub, bilingual tech blog, and creator showcase of **Mosarof Hossain**.

## Key Features
- **7 Complete Pages**: Home, About Me, Portfolio, Blog, YouTube Videos, Social Media, and Contact.
- **Bilingual Support**: Instant switching between **English** and **Bengali (বাংলা)**.
- **Centralized Content Management**: Update the brand name, YouTube channel link, videos, blog posts, portfolio projects, images, and social links in a single file (`src/data/siteContent.ts`).
- **Cloudflare Pages Ready**: Builds cleanly into `dist/` with `npm run build` and includes `.node-version` (`22`) for automatic Cloudflare Pages builds.

## Quick Customization Map
- **Website Name, Email, YouTube Channel URL, Videos, Blog, Social Links**: `src/data/siteContent.ts`
- **Images & Photos**: Replace or add files in `src/assets/images/` or `public/assets/aistudio/` and update paths in `IMAGES` inside `src/data/siteContent.ts`
- **Colors & Fonts**: `src/index.css`
- **SEO Title, Description & Schema.org**: `index.html`

## Cloudflare Pages Deployment
1. Push this entire project folder to a GitHub repository.
2. Open **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**.
3. Use these build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variable** (optional): `NODE_VERSION = 22`
4. Every time you edit `src/data/siteContent.ts` (even from your phone on GitHub), Cloudflare Pages will automatically rebuild and publish your updated site.

For full Bengali instructions on mobile editing and backups, see `UPDATE_AND_BACKUP_GUIDE_BN.md`.
