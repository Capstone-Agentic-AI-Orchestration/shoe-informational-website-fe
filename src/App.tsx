export interface AppProps {
  title?: string;
}

export function App({ title = 'shoe-informational-website-fe' }: AppProps) {
  return (
    <main className="min-h-screen bg-surface text-ink antialiased">
      <section className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-6 py-24 sm:py-32">
        <p className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">Starter page</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
        <p className="max-w-prose text-lg leading-relaxed text-ink-muted">
          This page is replaced by the first feature you build.
        </p>
      </section>
    </main>
  );
}
