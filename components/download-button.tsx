"use client";

import { useState } from "react";

type DownloadButtonProps = {
  label: string;
  disabled?: boolean;
  loadingLabel?: string;
  buttonClassName?: string;
  containerClassName?: string;
  errorClassName?: string;
};

const defaultButtonClassName =
  "inline-flex min-h-14 items-center justify-center rounded-full border border-amber-300/70 bg-amber-200 px-6 text-sm font-semibold uppercase tracking-[0.24em] text-stone-950 transition hover:-translate-y-0.5 hover:bg-amber-100 disabled:cursor-not-allowed disabled:border-stone-700 disabled:bg-stone-900 disabled:text-stone-500";

export function DownloadButton({
  label,
  disabled = false,
  loadingLabel = "Redirecting to checkout...",
  buttonClassName,
  containerClassName,
  errorClassName,
}: DownloadButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    if (disabled || isLoading) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const theme = new URLSearchParams(window.location.search).get("theme");
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ theme }),
      });

      const data = (await response.json()) as { error?: string; url?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Unable to start checkout.");
      }

      window.location.href = data.url;
    } catch (checkoutError) {
      const message =
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unable to start checkout.";

      setError(message);
      setIsLoading(false);
    }
  }

  return (
    <div className={containerClassName ?? "flex w-full flex-col gap-3"}>
      <button
        type="button"
        onClick={handleCheckout}
        disabled={disabled || isLoading}
        className={buttonClassName ?? defaultButtonClassName}
      >
        {isLoading ? loadingLabel : label}
      </button>
      {error ? <p className={errorClassName ?? "text-sm text-rose-300"}>{error}</p> : null}
    </div>
  );
}
