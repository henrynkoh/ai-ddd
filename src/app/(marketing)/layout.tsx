export default function MarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <section className="min-h-screen bg-background">{children}</section>;
}
