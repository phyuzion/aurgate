# AURGATE

[Interactive trading demo](https://phyuzion.github.io/aurgate/) · [Trading desk](https://phyuzion.github.io/aurgate/trade/) · [Help center](https://phyuzion.github.io/aurgate/site/faq/)

A browser-only simulation built with React and Vite. Explore challenges, switch between three sample accounts, submit and cancel practice orders, close positions and review simulated outcomes. Market series, balances, leaderboards and checkout are illustrative. No real money, account verification, exchange integration or server-side messaging is involved.

Use fictional information. State stays in the browser's local storage and IndexedDB. A fresh browser profile starts with a sample portfolio.

## Run locally

Use Node.js 22.12 or newer. Run `npm ci` and `npm run dev`. Run `npm test` to check order accounting. For a root-hosted bundle run `npm run build`. For the GitHub project site run `npm run build:pages` and serve with `npm run preview -- --base=/aurgate/`.

Pushes to main publish the static build using GitHub Pages. If the repository is renamed, update the build base path in package.json. Stock routes receive static entry points, and client-generated account URLs use the SPA fallback.
