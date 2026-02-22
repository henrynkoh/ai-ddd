export default function DashboardPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">DDD Dashboard</h1>
      <p className="text-zinc-600 dark:text-zinc-300">
        This app is organized by domain: `user`, `payment`, and `order`.
      </p>
      <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-700 dark:text-zinc-200">
        <li>Domain entities and value objects in `src/domains/*/domain`</li>
        <li>Use-cases and orchestration in `src/domains/*/application`</li>
        <li>Persistence adapters in `src/domains/*/infrastructure`</li>
      </ul>
    </main>
  );
}
