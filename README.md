# Samson Foot + Ankle

Website for Samson Foot + Ankle (https://samsonfoot.com). Built with Astro and Tailwind, deployed on Netlify.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Content

- Blog posts: `src/content/blog/*.md` (frontmatter schema in `src/content.config.ts`)
- Pages: `src/pages/`
- Sitemap is generated at build time by `@astrojs/sitemap`.
- Contact form is handled by Netlify Forms.
