import { headers } from "next/headers";
import { detectPlatform, getPlatformLabel, isPaidDownloadSupported } from "@/lib/download";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { themePageRegistry } from "@/components/themes/theme-pages";
import { formatUsd, siteConfig } from "@/lib/site-config";
import { isStripeConfigured } from "@/lib/stripe";
import { defaultThemeId, isThemeSwitcherEnabled, resolveThemeId } from "@/lib/themes";

type HomePageProps = {
  searchParams: Promise<{
    theme?: string | string[];
  }>;
};

export default async function Home({ searchParams }: HomePageProps) {
  const { theme } = await searchParams;
  const requestHeaders = await headers();
  const platform = detectPlatform(requestHeaders.get("user-agent"));
  const platformLabel = getPlatformLabel(platform);
  const stripeReady = isStripeConfigured();
  const paidDownloadSupported = isPaidDownloadSupported(platform);
  const paidCheckoutEnabled = stripeReady && paidDownloadSupported;
  const selectedTheme = resolveThemeId(theme) ?? defaultThemeId;
  const ThemePage = themePageRegistry[selectedTheme];
  const priceLabel = paidDownloadSupported
    ? `Download for ${platformLabel}`
    : `Paid download unavailable for ${platformLabel}`;
  const checkoutNotice = !stripeReady
    ? "Set `STRIPE_SECRET_KEY` to enable website payments."
    : !paidDownloadSupported
      ? `Paid checkout is not available for ${platformLabel} yet. Use the free GitHub release instead.`
      : null;

  return (
    <>
      {isThemeSwitcherEnabled ? <ThemeSwitcher activeTheme={selectedTheme} /> : null}
      <ThemePage
        projectName={siteConfig.projectName}
        tagline={siteConfig.tagline}
        description={siteConfig.description}
        repoUrl={siteConfig.repoUrl}
        releasesUrl={siteConfig.releasesUrl}
        licenseName={siteConfig.licenseName}
        price={formatUsd(siteConfig.priceUsd)}
        priceLabel={priceLabel}
        platformLabel={platformLabel}
        heroNote={siteConfig.heroNote}
        supportNote={siteConfig.supportNote}
        features={siteConfig.features}
        facts={siteConfig.facts}
        faq={siteConfig.faq}
        stripeReady={stripeReady}
        paidDownloadSupported={paidDownloadSupported}
        paidCheckoutEnabled={paidCheckoutEnabled}
        checkoutNotice={checkoutNotice}
      />
    </>
  );
}
