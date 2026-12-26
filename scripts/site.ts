/**
 * Where the site lives. CI sets GITHUB_REPOSITORY; locally we fall back to the expected name. This
 * repository is served at its own domain (dist/CNAME, written by export-pages.ts); a fork builds for
 * its own GitHub Pages address, unless SITE_URL says otherwise.
 */
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? "andsouzam/vice-mapa").split("/");

export const REPO_URL = `https://github.com/${owner}/${repo}`;
export const SITE_URL = process.env.SITE_URL ?? `https://${owner.toLowerCase()}.github.io/${repo}`;
