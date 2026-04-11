import Link from "next/link";
import { defaultThemeId, resolveThemeId, themesWithGridLines } from "@/lib/themes";

type CancelPageProps = {
  searchParams: Promise<{
    theme?: string | string[];
  }>;
};

export default async function CancelPage({ searchParams }: CancelPageProps) {
  const { theme } = await searchParams;
  const selectedTheme = resolveThemeId(theme) ?? defaultThemeId;
  const usesGridLines = themesWithGridLines.includes(selectedTheme);

  return (
    <main
      className={`theme-shell theme-${selectedTheme} theme-status-shell ${usesGridLines ? "grid-lines" : ""} min-h-screen px-6 py-10 sm:px-10 lg:px-14`}
    >
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl items-center justify-center">
        <section className="panel theme-status-panel w-full rounded-[2rem] p-8 sm:p-10">
          <p className="theme-status-eyebrow text-xs uppercase tracking-[0.32em]">
            Checkout canceled
          </p>
          <h1 className="theme-status-title mt-4 font-display text-4xl sm:text-5xl">
            No payment was made.
          </h1>
          <p className="theme-status-copy mt-5 max-w-2xl text-base leading-8">
            Users can always return to the website checkout later or go directly to GitHub for the free public release. This page keeps that choice clear instead of treating cancellation like an error.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href={`/?theme=${selectedTheme}`}
              className="theme-status-primary inline-flex min-h-14 items-center justify-center rounded-full px-6 text-sm font-semibold uppercase tracking-[0.24em] transition hover:-translate-y-0.5"
            >
              Return to website
            </Link>
            <a
              href="https://github.com/your-org/your-project/releases/latest"
              target="_blank"
              rel="noreferrer"
              className="theme-status-secondary inline-flex min-h-14 items-center justify-center rounded-full px-6 text-sm font-semibold uppercase tracking-[0.24em] transition hover:-translate-y-0.5"
            >
              Open latest release
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
