export const SITE_URL = "https://hello-postinstall.vercel.app";
export const PACKAGE_NAME = "hello-postinstall";

export const OWASP_URL =
  "https://cheatsheetseries.owasp.org/cheatsheets/NPM_Security_Cheat_Sheet.html#3-minimize-attack-surfaces-by-ignoring-run-scripts";
export const NPM_URL = `https://www.npmjs.com/package/${PACKAGE_NAME}`;
export const REPO_URL = "https://github.com/markmiro/hello-postinstall-demo";

/** Path to the MDX readme within the repo (for GitHub edit links). */
export const README_MDX_REPO_PATH =
  "apps/hello-postinstall/src/pages/index.mdx" as const;

export const README_EDIT_ON_GITHUB_URL = `${REPO_URL}/edit/main/${README_MDX_REPO_PATH}`;
