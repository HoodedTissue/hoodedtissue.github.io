import Link from "next/link";
import PageTitle from "./components/pagetitle";

// With a static export this becomes out/404.html, which GitHub Pages serves
// for any address that doesn't exist.
export default function NotFound() {
  return (
    <>
      <PageTitle>Not found</PageTitle>
      <p>
        there&apos;s nothing at this address. <Link href="/">go home</Link>
      </p>
    </>
  );
}
