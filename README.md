# Aspire Day

Site for Aspire Day, a free, community-run, one-day conference all about Aspire. Next up: London, Friday 29 January 2027, co-located with [MAUI Day London](https://mauiday.net/london/).

Built with Vite, React 19, Tailwind CSS v4 and [Liquid Glass UI](https://liquidglass.onemorethink.dev/). Every push to `main` deploys to GitHub Pages.

## Develop

```sh
npm install
npm run dev
```

## Add or update an event

Event details, venue, links and the agenda live in `src/data/events.ts`. When tickets, the call for speakers or sponsorship open, set the matching URL in `links` and the buttons light up.

For a new city, add an entry to `events` and add its slug to `routes` in `scripts/spa-routes.mjs` so `/<city>/` works on a direct link. The home page always shows the next upcoming event.

## Liquid Glass

`src/components/liquid-glass/` is installed from the Liquid Glass registry. Don't edit those files; customise through props and classes.
