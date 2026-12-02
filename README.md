# XCheckParity

React + Vite app that tells whether a number is even or odd.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- Type into `input[name="number"]` and click Check (or press Enter).
- Even: "The number {n} is even!" — Odd: "Oops, {n} is odd!"
- Empty input or anything that is not a whole number: "Not a valid number!"
- No message is shown until Check is clicked.

## Deploy (Vercel)

```bash
npx vercel --prod
```
