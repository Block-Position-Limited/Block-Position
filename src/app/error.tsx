"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-obsidian text-ivory">
      <div className="mx-auto flex min-h-[60vh] max-w-[88rem] flex-col justify-center px-5 py-24 sm:px-8 lg:px-12">
        <p className="eyebrow text-olive">Something went wrong</p>
        <h1 className="text-display-lg mt-6 max-w-3xl">We could not load this page.</h1>
        <p className="text-lead mt-6 max-w-xl text-steel">Please try again. If the problem continues, return to the homepage.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <button type="button" onClick={reset} className="inline-flex min-h-12 items-center bg-olive px-6 font-medium text-obsidian">
            Try again
          </button>
          <Link href="/" className="inline-flex min-h-12 items-center border border-steel/40 px-6 font-medium">
            Return home
          </Link>
        </div>
        {error.digest && <p className="mt-8 font-mono text-xs text-steel-dim">Reference: {error.digest}</p>}
      </div>
    </section>
  );
}
