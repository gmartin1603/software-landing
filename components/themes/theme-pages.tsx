import type { ComponentType } from "react";
import { DownloadButton } from "@/components/download-button";
import type { ThemeId } from "@/lib/themes";

type Feature = {
  title: string;
  description: string;
};

type Fact = {
  label: string;
  value: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

export type ThemePageProps = {
  projectName: string;
  tagline: string;
  description: string;
  repoUrl: string;
  releasesUrl: string;
  licenseName: string;
  price: string;
  priceLabel: string;
  platformLabel: string;
  heroNote: string;
  supportNote: string;
  features: Feature[];
  facts: Fact[];
  faq: FaqItem[];
  stripeReady: boolean;
  paidDownloadSupported: boolean;
  paidCheckoutEnabled: boolean;
  checkoutNotice: string | null;
};

function ClassicTheme(props: ThemePageProps) {
  return (
    <main className="grid-lines min-h-screen">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
        <header className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.32em] text-amber-200/70">
              Open-source release website template
            </p>
            <div>
              <h1 className="font-display text-4xl tracking-tight text-[var(--color-paper)] sm:text-5xl lg:text-6xl">
                {props.projectName}
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--color-muted)] sm:text-lg">
                {props.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-stone-200">
            <a
              href={props.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/12 px-5 py-3 transition hover:border-amber-200/40 hover:text-amber-100"
            >
              Public Repo
            </a>
            <a
              href={props.releasesUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/12 px-5 py-3 transition hover:border-amber-200/40 hover:text-amber-100"
            >
              GitHub Releases
            </a>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-start">
          <div className="flex flex-col gap-8">
            <div className="space-y-6">
              <p className="max-w-3xl text-sm uppercase tracking-[0.32em] text-amber-200/70">
                Ship the release. Explain the value. Let users choose how to support it.
              </p>
              <h2 className="font-display max-w-4xl text-5xl leading-none tracking-tight text-[var(--color-paper)] sm:text-6xl lg:text-7xl">
                A storefront for software that stays honest about being open source.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
                {props.description}
              </p>
            </div>

            <div className="panel rounded-[2rem] p-8 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200/70">
                    Why this template works
                  </p>
                  <p className="font-display text-3xl leading-tight text-[var(--color-paper)] sm:text-4xl">
                    {props.heroNote}
                  </p>
                  <p className="max-w-xl text-base leading-7 text-[var(--color-muted)]">
                    {props.supportNote}
                  </p>
                </div>

                <div className="grid gap-4 rounded-[1.5rem] border border-amber-200/10 bg-black/20 p-5">
                  {props.facts.map((fact) => (
                    <div key={fact.label} className="border-b border-white/8 pb-4 last:border-b-0 last:pb-0">
                      <p className="text-xs uppercase tracking-[0.26em] text-amber-200/60">
                        {fact.label}
                      </p>
                      <p className="mt-2 text-lg font-medium text-[var(--color-paper)]">
                        {fact.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {props.features.map((feature) => (
                <article key={feature.title} className="panel rounded-[1.75rem] p-6">
                  <p className="text-xs uppercase tracking-[0.28em] text-amber-200/70">
                    Feature
                  </p>
                  <h3 className="mt-4 font-display text-2xl text-[var(--color-paper)]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <aside className="panel sticky top-8 rounded-[2rem] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.32em] text-amber-200/70">
              Download options
            </p>
            <div className="mt-5 border-b border-white/10 pb-7">
              <p className="font-display text-4xl text-[var(--color-paper)] sm:text-5xl">
                {props.price}
              </p>
              <p className="mt-3 text-base leading-7 text-[var(--color-muted)]">
                Charge for the smoothest checkout flow, keep the source public, and start the direct asset download after payment.
              </p>
            </div>

            <div className="mt-7 space-y-4">
              <DownloadButton label={props.priceLabel} disabled={!props.paidCheckoutEnabled} />
              <a
                href={props.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-14 w-full items-center justify-center rounded-full border border-white/12 px-6 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-paper)] transition hover:-translate-y-0.5 hover:border-amber-200/40 hover:bg-white/5"
              >
                Download free on GitHub
              </a>
            </div>

            <div className="mt-6 space-y-3 text-sm leading-7 text-[var(--color-muted)]">
              <p>
                Paid checkout is handled by Stripe. The app stays open source and links to the public repo directly.
              </p>
              {props.checkoutNotice ? (
                <p className="rounded-2xl border border-amber-200/10 bg-amber-200/5 px-4 py-3 text-amber-100">
                  {props.checkoutNotice}
                </p>
              ) : null}
            </div>
          </aside>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="panel rounded-[2rem] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.32em] text-amber-200/70">
              Open source first
            </p>
            <h2 className="mt-4 font-display text-3xl text-[var(--color-paper)] sm:text-4xl">
              Make the public repository part of the sales story.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-[var(--color-muted)]">
              Explain how the project is built, link to issues and release notes, and show the license right next to the commercial support path. Transparency is the point.
            </p>
            <dl className="mt-8 grid gap-4 text-sm text-[var(--color-muted)]">
              <div className="rounded-[1.4rem] border border-white/8 bg-black/15 p-5">
                <dt className="text-xs uppercase tracking-[0.26em] text-amber-200/60">
                  Public repo
                </dt>
                <dd className="mt-2 break-all text-[var(--color-paper)]">{props.repoUrl}</dd>
              </div>
              <div className="rounded-[1.4rem] border border-white/8 bg-black/15 p-5">
                <dt className="text-xs uppercase tracking-[0.26em] text-amber-200/60">
                  License
                </dt>
                <dd className="mt-2 text-[var(--color-paper)]">{props.licenseName}</dd>
              </div>
            </dl>
          </div>

          <div className="panel rounded-[2rem] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.32em] text-amber-200/70">FAQ</p>
            <div className="mt-6 divide-y divide-white/8">
              {props.faq.map((item) => (
                <article key={item.question} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="font-display text-2xl text-[var(--color-paper)]">
                    {item.question}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function NeonEditorialTheme(props: ThemePageProps) {
  return (
    <main className="theme-shell theme-neon-editorial grid-lines min-h-screen">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-6 sm:px-10 lg:px-14 lg:py-10">
        <header className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.36em] text-[var(--color-accent)]">
              Neon editorial release storefront
            </p>
            <div className="space-y-3">
              <h1 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[var(--color-paper)] sm:text-6xl lg:text-7xl">
                {props.projectName}
              </h1>
              <p className="max-w-2xl text-base leading-7 text-[var(--color-muted)] sm:text-lg">
                {props.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-[var(--color-paper)]">
            <a
              href={props.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/12 bg-white/5 px-5 py-3 transition hover:border-[var(--color-accent-strong)] hover:bg-white/8"
            >
              Public Repo
            </a>
            <a
              href={props.releasesUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/12 bg-white/5 px-5 py-3 transition hover:border-[var(--color-accent-strong)] hover:bg-white/8"
            >
              GitHub Releases
            </a>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          <div className="flex flex-col gap-8">
            <section className="glow-outline aurora-card relative overflow-hidden rounded-[2.6rem] p-8 sm:p-10 lg:p-12">
              <div className="absolute right-6 top-6 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-[var(--color-accent)]">
                v0.2 release kit
              </div>
              <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="space-y-7">
                  <p className="max-w-3xl text-sm uppercase tracking-[0.34em] text-[var(--color-accent)]">
                    Ship the release. Explain the value. Let users choose how to support it.
                  </p>
                  <h2 className="font-display max-w-4xl text-5xl leading-[0.9] tracking-[-0.06em] text-[var(--color-paper)] sm:text-6xl lg:text-8xl">
                    Open source with a sharper stage presence.
                  </h2>
                  <p className="max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
                    {props.description}
                  </p>
                </div>

                <div className="grid content-start gap-4 lg:pt-16">
                  <div className="rounded-[1.8rem] border border-white/10 bg-black/25 p-5">
                    <p className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent)]">
                      Why it lands
                    </p>
                    <p className="mt-3 font-display text-3xl leading-tight text-[var(--color-paper)]">
                      {props.heroNote}
                    </p>
                  </div>
                  <div className="rounded-[1.8rem] border border-white/10 bg-white/5 p-5">
                    <p className="text-sm leading-7 text-[var(--color-muted)]">{props.supportNote}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-5 md:grid-cols-3">
              {props.features.map((feature) => (
                <article key={feature.title} className="panel glow-outline rounded-[1.9rem] p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)]">
                    Signal
                  </p>
                  <h3 className="mt-4 font-display text-2xl text-[var(--color-paper)] sm:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </section>
          </div>

          <aside className="sticky top-8 grid gap-6">
            <section className="panel glow-outline rounded-[2.4rem] p-8 sm:p-10">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
                Download options
              </p>
              <div className="mt-5 border-b border-white/10 pb-7">
                <p className="font-display text-5xl font-semibold tracking-[-0.05em] text-[var(--color-paper)] sm:text-6xl">
                  {props.price}
                </p>
                <p className="mt-3 text-base leading-7 text-[var(--color-muted)]">
                  Charge for the fastest path to the file, keep the repo public, and let the buyer drop into a polished payment flow.
                </p>
              </div>

              <div className="mt-7 space-y-4">
                <DownloadButton
                  label={props.priceLabel}
                  disabled={!props.paidCheckoutEnabled}
                  buttonClassName="inline-flex min-h-14 items-center justify-center rounded-full border border-[var(--color-accent-strong)] bg-[var(--color-accent)] px-6 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-button-ink)] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_24px_60px_rgba(8,255,214,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-soft)] disabled:cursor-not-allowed disabled:border-[var(--color-disabled-border)] disabled:bg-[var(--color-disabled-bg)] disabled:text-[var(--color-disabled-text)]"
                  errorClassName="text-sm text-[var(--color-error)]"
                />
                <a
                  href={props.releasesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-14 w-full items-center justify-center rounded-full border border-white/12 bg-white/4 px-6 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-paper)] transition hover:-translate-y-0.5 hover:border-[var(--color-accent-strong)] hover:bg-white/8"
                >
                  Download free on GitHub
                </a>
              </div>

              <div className="mt-6 space-y-3 text-sm leading-7 text-[var(--color-muted)]">
                <p>
                  Paid checkout is handled by Stripe. The code stays public and the GitHub release remains one click away.
                </p>
                {props.checkoutNotice ? (
                  <p className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-[var(--color-paper)]">
                    {props.checkoutNotice}
                  </p>
                ) : null}
              </div>
            </section>

            <section className="panel rounded-[2.2rem] p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Release telemetry
              </p>
              <div className="mt-5 grid gap-4">
                {props.facts.map((fact) => (
                  <div key={fact.label} className="rounded-[1.4rem] border border-white/8 bg-black/20 p-4">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--color-muted)]">{fact.label}</p>
                    <p className="mt-2 text-lg font-medium text-[var(--color-paper)]">{fact.value}</p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="panel rounded-[2.2rem] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
              Open source first
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-[-0.04em] text-[var(--color-paper)] sm:text-5xl">
              Make the public repository part of the pitch, not the footnote.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-[var(--color-muted)]">
              Explain how the project is built, link to issues and release notes, and keep the license visible right next to the commercial shortcut.
            </p>
            <dl className="mt-8 grid gap-4 text-sm text-[var(--color-muted)]">
              <div className="rounded-[1.4rem] border border-white/8 bg-black/15 p-5">
                <dt className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent)]">
                  Public repo
                </dt>
                <dd className="mt-2 break-all text-[var(--color-paper)]">{props.repoUrl}</dd>
              </div>
              <div className="rounded-[1.4rem] border border-white/8 bg-black/15 p-5">
                <dt className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent)]">
                  License
                </dt>
                <dd className="mt-2 text-[var(--color-paper)]">{props.licenseName}</dd>
              </div>
            </dl>
          </div>

          <div className="panel rounded-[2.2rem] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">FAQ</p>
            <div className="mt-6 divide-y divide-white/8">
              {props.faq.map((item) => (
                <article key={item.question} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="font-display text-2xl tracking-[-0.03em] text-[var(--color-paper)] sm:text-3xl">
                    {item.question}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function PaperAtelierTheme(props: ThemePageProps) {
  return (
    <main className="theme-shell theme-paper-atelier grid-lines min-h-screen">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
        <header className="flex flex-col gap-8 border-b border-black/8 pb-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-4">
            <p className="eyebrow-rule text-xs uppercase tracking-[0.34em] text-[var(--color-accent)]">
              Paper atelier release page
            </p>
            <div>
              <h1 className="font-display text-5xl leading-none tracking-[-0.05em] text-stone-950 sm:text-6xl lg:text-7xl">
                {props.projectName}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-lg">
                {props.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-stone-950">
            <a
              href={props.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-black/10 bg-white/45 px-5 py-3 transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              Public Repo
            </a>
            <a
              href={props.releasesUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-black/10 bg-white/45 px-5 py-3 transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              GitHub Releases
            </a>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="flex flex-col gap-8">
            <section className="paper-frame panel relative overflow-hidden rounded-[2.5rem] p-8 sm:p-10 lg:p-12">
              <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-6">
                  <p className="eyebrow-rule text-sm uppercase tracking-[0.3em] text-[var(--color-accent)]">
                    Ship the release. Explain the value. Let users choose how to support it.
                  </p>
                  <h2 className="font-display max-w-4xl text-6xl leading-[0.88] tracking-[-0.05em] text-stone-950 sm:text-7xl lg:text-[5.5rem]">
                    Built like a launch note, priced like a tip jar.
                  </h2>
                  <p className="max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
                    {props.description}
                  </p>
                </div>

                <div className="grid gap-5 self-end lg:pl-6">
                  <div className="rounded-[1.7rem] border border-black/10 bg-[rgba(255,255,255,0.55)] p-6">
                    <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                      Why this template works
                    </p>
                    <p className="mt-4 font-display text-3xl leading-tight text-stone-950 sm:text-4xl">
                      {props.heroNote}
                    </p>
                  </div>
                  <p className="text-base leading-8 text-[var(--color-muted)]">{props.supportNote}</p>
                </div>
              </div>
            </section>

            <section className="grid gap-5 md:grid-cols-3">
              {props.features.map((feature) => (
                <article key={feature.title} className="paper-frame panel rounded-[1.8rem] p-6">
                  <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                    Column
                  </p>
                  <h3 className="mt-4 font-display text-3xl leading-tight text-stone-950">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </section>
          </div>

          <aside className="sticky top-8 grid gap-6">
            <section className="paper-frame panel rounded-[2.5rem] p-8 sm:p-10">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
                Download options
              </p>
              <div className="mt-5 border-b border-black/8 pb-7">
                <p className="font-display text-5xl leading-none text-stone-950 sm:text-6xl">
                  {props.price}
                </p>
                <p className="mt-3 text-base leading-7 text-[var(--color-muted)]">
                  Charge for convenience, keep the source visible, and guide supporters into a clean receipt-and-download path.
                </p>
              </div>

              <div className="mt-7 space-y-4">
                <DownloadButton
                  label={props.priceLabel}
                  disabled={!props.paidCheckoutEnabled}
                  buttonClassName="inline-flex min-h-14 items-center justify-center rounded-full border border-[var(--color-accent)] bg-[var(--color-accent)] px-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-button-ink)] transition hover:-translate-y-0.5 hover:bg-[var(--color-accent-soft)] disabled:cursor-not-allowed disabled:border-[var(--color-disabled-border)] disabled:bg-[var(--color-disabled-bg)] disabled:text-[var(--color-disabled-text)]"
                  errorClassName="text-sm text-[var(--color-error)]"
                />
                <a
                  href={props.releasesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-14 w-full items-center justify-center rounded-full border border-black/10 bg-white/45 px-6 text-sm font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Download free on GitHub
                </a>
              </div>

              <div className="mt-6 space-y-3 text-sm leading-7 text-[var(--color-muted)]">
                <p>
                  Paid checkout is handled by Stripe. The project stays open source and the public release remains visible.
                </p>
                {props.checkoutNotice ? (
                  <p className="rounded-2xl border border-black/10 bg-white/50 px-4 py-3 text-stone-950">
                    {props.checkoutNotice}
                  </p>
                ) : null}
              </div>
            </section>

            <section className="paper-frame panel rounded-[2rem] p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Edition notes
              </p>
              <div className="mt-5 grid gap-4">
                {props.facts.map((fact) => (
                  <div key={fact.label} className="rounded-[1.2rem] border border-black/8 bg-white/40 p-4">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--color-muted)]">{fact.label}</p>
                    <p className="mt-2 text-lg font-semibold text-stone-950">{fact.value}</p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="paper-frame panel rounded-[2.2rem] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
              Open source first
            </p>
            <h2 className="mt-4 font-display text-4xl leading-none text-stone-950 sm:text-5xl">
              Let transparency read like part of the design system.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-[var(--color-muted)]">
              Explain how the project is built, link to issues and release notes, and show the license right next to the commercial support path. Transparency is the point.
            </p>
            <dl className="mt-8 grid gap-4 text-sm text-[var(--color-muted)]">
              <div className="rounded-[1.4rem] border border-black/8 bg-white/45 p-5">
                <dt className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent)]">
                  Public repo
                </dt>
                <dd className="mt-2 break-all text-stone-950">{props.repoUrl}</dd>
              </div>
              <div className="rounded-[1.4rem] border border-black/8 bg-white/45 p-5">
                <dt className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent)]">
                  License
                </dt>
                <dd className="mt-2 text-stone-950">{props.licenseName}</dd>
              </div>
            </dl>
          </div>

          <div className="paper-frame panel rounded-[2.2rem] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">FAQ</p>
            <div className="mt-6 divide-y divide-black/8">
              {props.faq.map((item) => (
                <article key={item.question} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="font-display text-3xl leading-tight text-stone-950">
                    {item.question}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function IndustrialTerminalTheme(props: ThemePageProps) {
  return (
    <main className="theme-shell theme-industrial-terminal grid-lines min-h-screen">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-5 sm:px-8 lg:px-12 lg:py-8">
        <header className="flex flex-col gap-6 border border-[var(--color-line)] bg-black/25 p-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-4">
            <p className="status-line text-[var(--color-accent)]">
              <span>release_system</span>
              <span>open_source</span>
            </p>
            <div>
              <h1 className="font-display text-5xl uppercase leading-[0.92] tracking-[-0.04em] text-[var(--color-paper)] sm:text-6xl lg:text-7xl">
                {props.projectName}
              </h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
                {props.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-[var(--color-paper)]">
            <a
              href={props.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-[var(--color-line)] bg-black/30 px-4 py-3 uppercase tracking-[0.2em] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              Public Repo
            </a>
            <a
              href={props.releasesUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-[var(--color-line)] bg-black/30 px-4 py-3 uppercase tracking-[0.2em] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              GitHub Releases
            </a>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="flex flex-col gap-6">
            <section className="terminal-frame panel overflow-hidden p-7 sm:p-9 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
                    Ship the release. Explain the value. Let users choose how to support it.
                  </p>
                  <h2 className="font-display max-w-4xl text-5xl uppercase leading-[0.92] tracking-[-0.03em] text-[var(--color-paper)] sm:text-6xl lg:text-7xl">
                    Honest distribution for open builds.
                  </h2>
                  <p className="max-w-2xl text-sm leading-8 text-[var(--color-muted)] sm:text-base">
                    {props.description}
                  </p>
                </div>

                <div className="grid gap-4 self-start border border-[var(--color-line)] bg-black/30 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)]">
                    Why this template works
                  </p>
                  <p className="text-2xl font-semibold uppercase leading-tight text-[var(--color-paper)] sm:text-3xl">
                    {props.heroNote}
                  </p>
                  <p className="text-sm leading-7 text-[var(--color-muted)]">{props.supportNote}</p>
                </div>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-3">
              {props.features.map((feature) => (
                <article key={feature.title} className="panel border-l-4 border-l-[var(--color-accent)] p-6">
                  <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                    Module
                  </p>
                  <h3 className="mt-4 text-xl font-semibold uppercase leading-tight text-[var(--color-paper)] sm:text-2xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </section>
          </div>

          <aside className="sticky top-8 grid gap-6">
            <section className="terminal-frame panel p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
                Download options
              </p>
              <div className="mt-5 border-b border-[var(--color-line)] pb-7">
                <p className="font-display text-5xl uppercase leading-none text-[var(--color-paper)] sm:text-6xl">
                  {props.price}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                  Charge for the direct route, keep the repository public, and trigger the file handoff right after payment.
                </p>
              </div>

              <div className="mt-7 space-y-4">
                <DownloadButton
                  label={props.priceLabel}
                  disabled={!props.paidCheckoutEnabled}
                  buttonClassName="inline-flex min-h-14 items-center justify-center rounded-sm border border-[var(--color-accent)] bg-[var(--color-accent)] px-6 text-sm font-semibold uppercase tracking-[0.26em] text-[var(--color-button-ink)] transition hover:-translate-y-0.5 hover:bg-[var(--color-accent-soft)] disabled:cursor-not-allowed disabled:border-[var(--color-disabled-border)] disabled:bg-[var(--color-disabled-bg)] disabled:text-[var(--color-disabled-text)]"
                  errorClassName="text-sm text-[var(--color-error)]"
                />
                <a
                  href={props.releasesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-14 w-full items-center justify-center border border-[var(--color-line)] bg-black/28 px-6 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-paper)] transition hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Download free on GitHub
                </a>
              </div>

              <div className="mt-6 space-y-3 text-sm leading-7 text-[var(--color-muted)]">
                <p>
                  Paid checkout is handled by Stripe. The code stays public and the release is still openly downloadable.
                </p>
                {props.checkoutNotice ? (
                  <p className="border border-[var(--color-line)] bg-[rgba(214,255,69,0.05)] px-4 py-3 text-[var(--color-paper)]">
                    {props.checkoutNotice}
                  </p>
                ) : null}
              </div>
            </section>

            <section className="panel p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                System facts
              </p>
              <div className="mt-5 grid gap-3">
                {props.facts.map((fact) => (
                  <div key={fact.label} className="border border-[var(--color-line)] bg-black/28 p-4">
                    <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--color-muted)]">{fact.label}</p>
                    <p className="mt-2 text-lg font-semibold text-[var(--color-paper)]">{fact.value}</p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="panel p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
              Open source first
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] text-[var(--color-paper)] sm:text-5xl">
              Put the repo in the operating manual.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-[var(--color-muted)]">
              Explain how the project is built, link to issues and release notes, and show the license right next to the commercial support path. Transparency is the point.
            </p>
            <dl className="mt-8 grid gap-4 text-sm text-[var(--color-muted)]">
              <div className="border border-[var(--color-line)] bg-black/22 p-5">
                <dt className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent)]">
                  Public repo
                </dt>
                <dd className="mt-2 break-all text-[var(--color-paper)]">{props.repoUrl}</dd>
              </div>
              <div className="border border-[var(--color-line)] bg-black/22 p-5">
                <dt className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent)]">
                  License
                </dt>
                <dd className="mt-2 text-[var(--color-paper)]">{props.licenseName}</dd>
              </div>
            </dl>
          </div>

          <div className="panel p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">FAQ</p>
            <div className="mt-6 divide-y divide-[var(--color-line)]">
              {props.faq.map((item) => (
                <article key={item.question} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="text-xl font-semibold uppercase leading-tight text-[var(--color-paper)] sm:text-2xl">
                    {item.question}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function CyberpunkTheme(props: ThemePageProps) {
  return (
    <main className="theme-shell theme-cyberpunk min-h-screen p-8 lg:p-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="space-y-12">
          <header>
            <h1 className="font-display text-5xl tracking-widest text-[var(--color-accent-secondary)] md:text-7xl">
              {props.projectName}
            </h1>
            <p className="mt-6 inline-block bg-[var(--color-accent)] px-2 text-xl font-bold text-[var(--color-paper)]">
              {props.tagline}
            </p>
          </header>

          <div className="panel p-6">
            <h2 className="mb-4 font-display text-2xl text-[var(--color-accent)]">SYSTEM_DESCRIPTION</h2>
            <p className="font-mono leading-relaxed text-[var(--color-muted)]">{props.description}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {props.features.slice(0, 2).map((feature) => (
              <div key={feature.title} className="panel border-l-4 border-l-[var(--color-accent)] p-4">
                <h3 className="font-display text-xl text-[var(--color-paper)]">{feature.title}</h3>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8 lg:mt-24">
          <aside className="panel relative overflow-hidden p-8">
            <div className="absolute right-0 top-0 bg-[var(--color-accent)] p-2 text-xs font-bold text-[var(--color-paper)]">
              ROOT_ACCESS
            </div>
            <h2 className="mb-6 font-display text-4xl text-[var(--color-paper)]">{props.price}</h2>
            <DownloadButton
              label="ACQUIRE_PAYLOAD"
              loadingLabel="INITIATING..."
              disabled={!props.paidCheckoutEnabled}
              buttonClassName="inline-flex min-h-14 items-center justify-center border-2 border-transparent bg-[var(--color-accent)] px-6 text-sm font-bold uppercase tracking-[0.28em] text-[var(--color-paper)] transition-all hover:border-[var(--color-accent-secondary)] hover:bg-transparent hover:text-[var(--color-accent-secondary)] disabled:cursor-not-allowed disabled:opacity-50"
              errorClassName="text-sm text-[var(--color-accent)]"
            />

            <div className="mt-8 border-t border-dashed border-[var(--color-muted)] pt-8">
              <a
                href={props.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="block text-center text-sm font-bold uppercase text-[var(--color-accent-secondary)] transition-colors hover:text-[var(--color-accent)]"
              >
                &gt; Bypass: Free GitHub Release
              </a>
            </div>

            {props.checkoutNotice ? (
              <p className="mt-6 border border-[var(--color-accent-secondary)] bg-black/40 px-4 py-3 text-sm leading-7 text-[var(--color-paper)]">
                {props.checkoutNotice}
              </p>
            ) : null}
          </aside>

          <div className="panel p-6">
            <h3 className="mb-4 font-display text-xl text-[var(--color-accent-secondary)]">TELEMETRY_DATA</h3>
            {props.facts.map((fact) => (
              <div key={fact.label} className="flex justify-between border-b border-[#333] py-2 last:border-0">
                <span className="text-sm text-[var(--color-muted)]">{fact.label}</span>
                <span className="font-bold text-[var(--color-paper)]">{fact.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function MinimalZenTheme(props: ThemePageProps) {
  return (
    <main className="theme-shell theme-minimal-zen min-h-screen px-8 py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-16 text-center">
        <header className="space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">A quiet release</p>
          <h1 className="font-display text-5xl text-[var(--color-paper)] md:text-7xl">{props.projectName}</h1>
          <p className="mx-auto max-w-xl text-lg font-light leading-relaxed text-[var(--color-muted)]">
            {props.tagline}
          </p>
        </header>

        <div className="my-4 h-px w-full bg-gradient-to-r from-transparent via-[#e0e0e0] to-transparent" />

        <section className="grid w-full grid-cols-1 gap-12 text-left md:grid-cols-2">
          <div className="space-y-8">
            <h2 className="font-display text-3xl">The Philosophy</h2>
            <p className="leading-loose text-[var(--color-muted)]">{props.description}</p>
            <p className="leading-loose text-[var(--color-muted)]">{props.heroNote}</p>
            <p className="text-sm leading-8 text-[var(--color-muted)]">{props.supportNote}</p>
          </div>

          <div className="panel flex flex-col items-center justify-center space-y-8 p-10 text-center">
            <h3 className="font-display text-4xl">{props.price}</h3>
            <p className="text-sm text-[var(--color-muted)]">Support the minimal craft.</p>
            <div className="w-full max-w-xs">
              <DownloadButton
                label="Support & Download"
                loadingLabel="Please wait..."
                disabled={!props.paidCheckoutEnabled}
                buttonClassName="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-paper)] px-6 text-sm font-medium tracking-[0.08em] text-[var(--color-ink)] transition-colors duration-300 hover:bg-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
                errorClassName="text-center text-sm text-red-500"
              />
            </div>
            <a
              href={props.releasesUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[var(--color-muted)] underline underline-offset-4 transition-colors hover:text-[var(--color-paper)]"
            >
              Or download freely via GitHub
            </a>
            {props.checkoutNotice ? (
              <p className="max-w-sm text-sm leading-7 text-[var(--color-muted)]">{props.checkoutNotice}</p>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}

function ComicBookTheme(props: ThemePageProps) {
  return (
    <main className="theme-shell theme-comic-book min-h-screen overflow-hidden p-6 md:p-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <header className="relative mb-16 mt-12 w-full text-center">
          <div className="absolute left-1/2 top-1/2 -z-10 h-32 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent-secondary)] opacity-50 blur-2xl" />
          <p className="mb-4 -ml-32 -rotate-2 font-display text-2xl text-[var(--color-accent)] md:-ml-64 md:text-4xl">
            INTRODUCING...
          </p>
          <h1
            className="font-display rotate-1 text-7xl text-white md:text-9xl"
            style={{
              textShadow:
                "6px 6px 0 #111, -2px -2px 0 #111, 2px -2px 0 #111, -2px 2px 0 #111, 2px 2px 0 #111",
            }}
          >
            {props.projectName}
          </h1>
          <p className="panel mt-8 inline-block max-w-2xl rotate-1 bg-white px-6 py-4 text-center text-xl font-bold md:text-2xl">
            {props.tagline}
          </p>
        </header>

        <section className="grid grid-cols-1 gap-12 md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-12">
            <div className="panel bg-[var(--color-accent-secondary)] p-8">
              <h2
                className="mb-4 font-display text-5xl text-white"
                style={{ textShadow: "4px 4px 0 #111" }}
              >
                THE STORY
              </h2>
              <p className="rounded-lg border-2 border-black bg-white p-4 text-xl font-bold">
                {props.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {props.features.slice(0, 2).map((feature, index) => (
                <article
                  key={feature.title}
                  className={`panel bg-white p-6 transform ${index % 2 === 0 ? "rotate-2" : "-rotate-2"}`}
                >
                  <h3 className="font-display text-3xl text-[var(--color-accent)]">{feature.title}</h3>
                  <p className="mt-4 text-lg font-medium leading-snug">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="panel sticky top-12 self-start space-y-8 bg-[#ff9900] p-8 -rotate-1">
            <div className="relative border-4 border-black bg-white p-6 text-center">
              <span className="absolute -right-6 -top-6 rotate-12 border-4 border-black bg-[var(--color-accent)] px-4 py-2 font-display text-4xl text-white">
                NEW!
              </span>
              <p className="font-display text-7xl text-[var(--color-paper)]">{props.price}</p>
              <p className="mt-4 text-lg font-bold">Buy it here. Support the creator!</p>
            </div>

            <DownloadButton
              label="SMASH TO BUY!"
              loadingLabel="POW! WAIT..."
              disabled={!props.paidCheckoutEnabled}
              buttonClassName="inline-flex min-h-16 items-center justify-center border-4 border-black bg-[var(--color-accent)] px-6 font-display text-2xl tracking-[0.2em] text-white shadow-[6px_6px_0px_#111] transition-all hover:translate-y-1 hover:shadow-[2px_2px_0px_#111] disabled:cursor-not-allowed disabled:opacity-50"
              errorClassName="font-display text-xl text-[var(--color-accent)]"
            />

            <div className="text-center">
              <a
                href={props.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block border-b-4 border-black pb-1 font-display text-2xl text-[var(--color-paper)] transition-colors hover:text-white"
              >
                OR GRAB IT FREE ON GITHUB!
              </a>
            </div>

            <div className="border-2 border-black bg-white p-4 text-center text-sm font-bold">
              {props.facts[0]?.label}: {props.facts[0]?.value}
            </div>

            {props.checkoutNotice ? (
              <div className="border-2 border-black bg-white p-4 text-center text-sm font-bold">
                {props.checkoutNotice}
              </div>
            ) : null}
          </aside>
        </section>
      </div>
    </main>
  );
}

export const themePageRegistry: Record<ThemeId, ComponentType<ThemePageProps>> = {
  classic: ClassicTheme,
  "neon-editorial": NeonEditorialTheme,
  "paper-atelier": PaperAtelierTheme,
  "industrial-terminal": IndustrialTerminalTheme,
  cyberpunk: CyberpunkTheme,
  "minimal-zen": MinimalZenTheme,
  "comic-book": ComicBookTheme,
};
