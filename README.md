# TestNodejs

A simple pure Node.js web server built without any external framework like Express.

## How it works

The project uses Node's built-in `http` and `fs` modules.
It creates an HTTP server that listens on port `3000`. When a request is received, it checks the `url` property of the request object and serves the corresponding HTML file from the `public` directory using `fs.readFileSync`.

## Routes

The server handles the following routes:

- `/home` - Serves `public/home.html`
- `/about` - Serves `public/about.html`
- `/contact` - Serves `public/contact.html`

Any other route not listed above will fall back to serving a 404 page (`public/404.html`) with a `404 Not Found` status code.

## Running the project

You can run the project using node or nodemon:

```bash
# Using node
node index.js

# Using nodemon (if you have it installed or mapped to an npm script like npm run dev)
npm run dev
```

Then visit `http://localhost:3000/home` in your browser.
