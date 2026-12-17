import Link from "next/link";
import type { MDXComponents } from "mdx/types";

/*
  How elements inside a post render. Links to other pages on this site use
  Next's <Link> (instant client-side navigation); outside links open normally.
  Add your own components here and every post can use them by name.
*/
export const mdxComponents: MDXComponents = {
  a: ({ href = "", children, ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} {...props}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    ),
};
