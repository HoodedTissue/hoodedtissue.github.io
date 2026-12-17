// The heading at the top of each page: bold serif, a little larger than body text.
export default function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="mb-5 text-2xl font-bold">{children}</h1>;
}
