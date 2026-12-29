This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Tic-tac-toe

To play against TypeSafe's Jev, copy `.env.example` to `.env.local`, set `TYPESAFE_API_KEY`, restart the development server, and visit [http://localhost:3000/tic-tac-toe](http://localhost:3000/tic-tac-toe). The board and complete move history are sent to the server after every human turn; the server asks Jev to select one of the currently legal moves. The app owns the game state and continuity.

For Vercel, add `TYPESAFE_API_KEY` in the project's Environment Variables settings and redeploy. The key is read only by the route handler and is never sent to the browser.

## Lab: private experiments

Anything under `app/lab` ships with the site but needs a password. Visitors without it get a 401, and nothing links to it.

1. Once: set `LAB_PASSWORD` to a long random value (`openssl rand -base64 24`) in Vercel's Environment Variables, then redeploy. Until it is set, `/lab` is a 404. `npm run dev` needs no password.
2. Add `app/lab/<name>/page.tsx` as a server component whose first line is `await requireLab()` (from `@/lib/lab`), and list it in `app/lab/page.tsx`. Put interactive parts in a client component it renders.
3. Put its API routes in `app/lab/<name>/api/route.ts`, with the same first line in every handler. The build fails if one is missing.
4. To make it public, move the folder out of `app/lab` and drop the check.

The password covers what the server returns, not the code. This repo is public, and so are `public/` and browser JavaScript, so keep keys in environment variables, load personal data at request time, and never commit it.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
