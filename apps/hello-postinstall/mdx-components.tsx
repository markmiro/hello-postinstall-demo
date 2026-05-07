import type { MDXComponents } from "mdx/types";
import type { AnchorHTMLAttributes } from "react";

function MdxAnchor({
  href,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external =
    typeof href === "string" &&
    (href.startsWith("http:") || href.startsWith("https:"));
  return (
    <a
      href={href}
      {...rest}
      {...(external ? { rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function useMDXComponents(
  components: MDXComponents = {},
): MDXComponents {
  return {
    ...components,
    a: MdxAnchor,
  };
}
