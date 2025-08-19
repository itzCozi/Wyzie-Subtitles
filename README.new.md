# Wyzie Subtitles

This is an Astro project with MDX support, Tailwind CSS, TypeScript, and Prettier, ready to be deployed to Cloudflare Pages.

## 🚀 Project Structure

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Button.astro
│   │   ├── Header.astro
│   │   └── Welcome.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── example.mdx
│   ├── styles/
│   │   └── global.css
│   └── utils/
│       └── strings.ts
├── .prettierrc
├── .prettierignore
├── astro.config.mjs
├── package.json
├── tailwind.config.mjs
└── tsconfig.json
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command          | Action                                           |
| :--------------- | :----------------------------------------------- |
| `pnpm install`   | Installs dependencies                            |
| `pnpm dev`       | Starts local dev server at `localhost:4321`      |
| `pnpm build`     | Build your production site to `./dist/`          |
| `pnpm preview`   | Preview your build locally, before deploying     |
| `pnpm astro ...` | Run CLI commands like `astro add`, `astro check` |
| `pnpm format`    | Format code with Prettier                        |

## 💻 Technologies Used

- [Astro](https://astro.build/) - The web framework for content-driven websites
- [MDX](https://mdxjs.com/) - Markdown for the component era
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) - JavaScript with syntax for types
- [Prettier](https://prettier.io/) - An opinionated code formatter

## 📝 Deployment

This project is configured to be deployed on Cloudflare Pages. Simply connect your GitHub repository to Cloudflare Pages and use the following build settings:

- **Build command:** `pnpm build`
- **Build directory:** `dist`
