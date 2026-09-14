'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center relative overflow-hidden pt-24 pb-16">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-pink/20 rounded-full blur-3xl" />

      <div className="relative z-10 text-center container-custom max-w-lg">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          SOMETHING WENT WRONG
        </h1>
        <p className="text-white/60 mt-3 text-sm leading-relaxed">
          An unexpected error occurred while loading this page.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={() => reset()} className="btn-primary px-8 py-3 w-full sm:w-auto">
            Try Again
          </button>
          <Link href="/" className="btn-secondary px-8 py-3 w-full sm:w-auto">
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
