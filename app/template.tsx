// Next.js re-mounts a template on every navigation (a layout stays mounted),
// so wrapping each page here gives it a short fade-in when you move between
// pages. The animation itself is `.page-enter` in globals.css.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
