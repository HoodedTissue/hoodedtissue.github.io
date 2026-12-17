// The serif heading at the top of each page.
export default function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="mb-6 font-serif text-3xl">{children}</h1>;
}
