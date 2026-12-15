// Empty shim for Node-only modules (e.g. 'canvas') that are imported
// transitively by pdfjs-dist but are never used in our browser-only
// PDF rendering paths. Turbopack resolves this file on the server side
// instead of trying to find the native `canvas` package.
module.exports = {};
