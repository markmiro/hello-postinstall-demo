import type { Metadata } from "next";
import type { SoftwareSourceCode, WithContext } from "schema-dts";

import { ReadmeMdx } from "@/components/readme-mdx";
import { PACKAGE_NAME, REPO_URL, SITE_URL } from "@/lib/utils";

const PAGE_TITLE = "hello-postinstall";
const PAGE_DESCRIPTION =
  "A tiny npm package to demonstrate why running install scripts from untrusted packages is risky";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: PACKAGE_NAME,
    description: PAGE_DESCRIPTION,
    codeRepository: REPO_URL,
    programmingLanguage: "JavaScript",
    runtimePlatform: "Node.js",
    license: "https://opensource.org/licenses/MIT",
    url: SITE_URL,
    author: {
      "@type": "Person",
      name: "Mark Miro",
      url: "https://github.com/markmiro",
    },
  } satisfies WithContext<SoftwareSourceCode>;

  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col gap-8 px-6 py-16 sm:py-24">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article
        aria-labelledby="readme-heading"
        className="flex min-h-0 flex-1 flex-col"
      >
        <ReadmeMdx />
      </article>

      <footer className="mt-auto pt-8 text-sm text-muted-foreground">
        <p>
          MIT licensed. Source on{" "}
          <a
            href={REPO_URL}
            className="underline underline-offset-4 hover:no-underline"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
