"use client";

import Readme from "@/content/readme.mdx";

/** MDX uses the client JSX runtime; importing it from a server component conflicts with `react.react-server`. */
export function ReadmeMdx() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="prose prose-neutral flex min-h-0 max-w-none flex-1 flex-col dark:prose-invert prose-headings:scroll-mt-24 prose-code:text-foreground prose-code:before:content-none prose-code:after:content-none prose-pre:bg-muted prose-pre:text-foreground prose-table:block prose-table:overflow-x-auto">
        <Readme />
      </div>
    </div>
  );
}
