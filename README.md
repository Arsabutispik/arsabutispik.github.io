# ispik.dev

My portfolio and blog, live at [ispik.dev](https://ispik.dev).

It's a static site built with [Next.js](https://nextjs.org), [MUI](https://mui.com) and Tailwind CSS. Blog posts are written in MDX.

## Running it locally

You need Node.js 20.9 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Then open [localhost:3000](http://localhost:3000).

| Command      | What it does                       |
| ------------ | ---------------------------------- |
| `pnpm dev`   | Starts the development server      |
| `pnpm build` | Builds the static site into `out/` |
| `pnpm lint`  | Runs ESLint                        |

## Writing a blog post

Add an `.mdx` file to `src/content/blog`. The file name becomes the URL, so `my-post.mdx` is served at `/blog/my-post`.

```mdx
---
title: 'My Post'
date: '2026-12-24'
excerpt: 'Shown in the post list, search results and link previews.'
---

Start sections with `##`, since the title is already the page's main heading.
```

The post is added to the blog page and the sitemap automatically.

## Where things are

- `src/app/page.tsx`: the home page, including the skills list
- `src/app/projects/projects.ts`: the projects. The first two are featured on the home page.
- `src/content/blog`: the blog posts
- `src/lib/site.ts`: the site URL and the metadata shared by every page
- `src/theme.ts`: the MUI theme

## Deployment

Every push to `master` builds the site and deploys it to GitHub Pages with [GitHub Actions](.github/workflows/build.yml).

## Contact

[ispik@ispik.dev](mailto:ispik@ispik.dev)

## License

[MIT](LICENSE)
