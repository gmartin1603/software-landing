import { siteConfig } from "@/lib/site-config";

export type DownloadPlatform = "macos" | "windows" | "linux" | "default";

type DownloadTargets = typeof siteConfig.downloads;

export function getDownloadUrl(platform: DownloadPlatform = "default") {
  return siteConfig.downloads[platform] ?? siteConfig.downloads.default ?? siteConfig.releasesUrl;
}

export function getDownloadRouteUrl() {
  return `${siteConfig.siteUrl}/download`;
}

export function hasDirectDownloadUrl(platform: DownloadPlatform = "default") {
  return Boolean(siteConfig.downloads[platform] ?? siteConfig.downloads.default);
}

export function isPaidDownloadSupported(platform: DownloadPlatform = "default") {
  if (platform === "default") {
    return Boolean(siteConfig.downloads.default);
  }

  return Boolean(siteConfig.downloads[platform]);
}

export function detectPlatform(userAgent: string | null | undefined): DownloadPlatform {
  if (!userAgent) {
    return "default";
  }

  const normalizedUserAgent = userAgent.toLowerCase();

  if (normalizedUserAgent.includes("mac os") || normalizedUserAgent.includes("macintosh")) {
    return "macos";
  }

  if (normalizedUserAgent.includes("windows")) {
    return "windows";
  }

  if (normalizedUserAgent.includes("linux") || normalizedUserAgent.includes("x11")) {
    return "linux";
  }

  return "default";
}

export function getPlatformLabel(platform: DownloadPlatform) {
  switch (platform) {
    case "macos":
      return "macOS";
    case "windows":
      return "Windows";
    case "linux":
      return "Linux";
    default:
      return "your device";
  }
}

export function getAvailableDownloadPlatforms(downloads: DownloadTargets) {
  return (["macos", "windows", "linux"] as const).filter(
    (platform) => Boolean(downloads[platform]),
  );
}
