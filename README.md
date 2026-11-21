# Beatra Website

The website of [Beatra](https://beatra.app), a free Discord music bot: home, commands, premium plans, partners and legal pages, in seven languages. Take it as a starting point for your own bot's site.

**[beatra.vercel.app](https://beatra.vercel.app)**

![The home page: the headline on the left, a Discord window on the right where someone types /play and Beatra answers](docs/home.png)

| Commands | Premium | Phone |
|:---:|:---:|:---:|
| ![The command list with search and groups](docs/commands.png) | ![The premium plans](docs/premium.png) | ![The home page on a phone](docs/mobile.png) |

## What is in it

- **Home**: what the bot does, a Discord window that plays out a `/play` in miniature, the sources it plays from, how to start, and what Premium adds.
- **Commands**: all 38 slash commands with the bot's own descriptions, in every language. Search them, filter by group, click one to copy it.
- **Premium**: Personal, Server and Custom Bot plans in tabs, and a FAQ.
- **Partners**, **Terms of Service**, **Privacy Policy**, and a 404 page in the visitor's language.
- **Seven languages**: English, Turkish, Spanish, Portuguese, French, German, Russian. `/` sends each visitor to their browser's language and remembers the one they pick.
- **Every screen**: checked from 320px phones to 2560px displays, in all seven languages, so nothing runs off the side and no word is cut in half.
- **Quiet when asked**: with "reduce motion" on, everything is simply there.

## Built with

| | |
|:---|:---|
| Framework | [Next.js 16](https://nextjs.org) (App Router), [React 19](https://react.dev) |
| UI kit | [shadcn/ui](https://ui.shadcn.com) on [Radix](https://www.radix-ui.com) and [Tailwind CSS 4](https://tailwindcss.com) |
| Icons | [Lucide](https://lucide.dev); brand marks from [Simple Icons](https://simpleicons.org) via `react-icons` |
| Type | [Geist](https://vercel.com/font) and Geist Mono |
| Languages | plain JSON dictionaries, no i18n library |

Every page is generated at build time. There are no environment variables and nothing to configure.

## Run it

```bash
git clone https://github.com/umutxyp/Discord-Bot-Website.git
cd Discord-Bot-Website
npm install
npm run dev        # http://localhost:3000
```

`npm run build` builds it and `npm start` serves the build. It needs Node 22 or newer.

## Make it yours

| To change | Edit |
|:---|:---|
| Invite, support, vote and social links | [`src/resources/constants.js`](src/resources/constants.js) |
| The site's address (for SEO and the sitemap) | [`src/resources/seo.js`](src/resources/seo.js) |
| Any text, the plans, the FAQ, the legal pages | [`src/i18n/dictionaries/`](src/i18n/dictionaries), one file per language |
| The colours | the variables at the top of [`src/app/globals.css`](src/app/globals.css) |
| Which commands exist and how they are grouped | `commandGroups` in [`src/components/CommandBrowser.jsx`](src/components/CommandBrowser.jsx), with a description for each under `commands.list` in the dictionaries |
| The products on the partners page | `products` in [`src/app/[locale]/partners/page.jsx`](src/app/%5Blocale%5D/partners/page.jsx), with their text under `partners.products` |
| Logo and share image | `public/img` (the animated mark in the header is [`Logo.jsx`](src/components/Logo.jsx)) |

### The colours

The whole site uses neutral greys and one accent, the blue of the logo:

| Variable | What it colours |
|:---|:---|
| `--background`, `--card`, `--muted`, `--border` | the page, raised surfaces, lines |
| `--foreground`, `--muted-foreground`, `--subtle` | text, from strongest to quietest |
| `--primary` | buttons |
| `--brand` | links, icons and small accents on the dark page |

Change `--primary` and `--brand` to your own colour and the site follows. The Discord window on the home page keeps Discord's own colours, since it is a picture of Discord.

### Add a language

1. Copy `src/i18n/dictionaries/en.json` to your language's code, for example `it.json`, and translate it.
2. Add the code and its name to [`src/i18n/config.js`](src/i18n/config.js).
3. Add its loader to [`src/i18n/getDictionary.js`](src/i18n/getDictionary.js) and its import to [`src/app/[locale]/not-found.jsx`](src/app/%5Blocale%5D/not-found.jsx).

Every dictionary must have the same keys as the English one.

### Add a kit component

The kit's components live in `src/components/ui` and are yours to edit. To add another:

```bash
npx shadcn@latest add dialog
```

## How it is laid out

```
src/
  app/
    globals.css          the theme, and the few things Tailwind does not cover
    [locale]/            the pages: home, commands, premium, partners, tos, privacy
  components/            Header, Footer, DiscordMock, CommandBrowser, PremiumTabs, …
    ui/                  the shadcn/ui components
  i18n/                  the languages and their dictionaries
  resources/             links and the site's address
  proxy.js               sends / to the visitor's language
```

## Put it online

Import the repository on [Vercel](https://vercel.com/new) and deploy; it needs no settings. Any host that runs Next.js works the same way. Set `baseURL` in `src/resources/seo.js` to your address.

## License

[MIT](LICENSE). Made by [@umutxyp](https://github.com/umutxyp), part of [Codeshare](https://codeshare.me).
