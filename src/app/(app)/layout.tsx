export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <section className="min-h-screen bg-zinc-50 dark:bg-zinc-950">{children}</section>;
}
