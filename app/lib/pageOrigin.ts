/**
 * Where the app's own HTML pages live.
 *
 * perkos.xyz now serves the landing site, and the app's pages are served at
 * cloud.perkos.xyz (app.perkos.xyz serves the same pages). A page here must
 * not name a perkos.xyz URL as its canonical: that URL holds different
 * content, so the page would claim to be a copy of something it is not.
 *
 * This is separate from NEXT_PUBLIC_CANONICAL_URL on purpose. That one stays
 * https://perkos.xyz because the agent contracts (llms.txt, openapi.json,
 * /.well-known, /api) are still answered there by this app.
 */
export const PAGE_ORIGIN = (process.env.NEXT_PUBLIC_PAGE_ORIGIN ?? "https://cloud.perkos.xyz").replace(/\/$/, "");
