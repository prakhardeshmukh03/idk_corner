'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global Error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-[#090a10] text-white min-h-screen flex items-center justify-center font-sans">
        <div className="text-center p-8 max-w-md">
          <h1 className="text-3xl font-bold text-white mb-2">System Error</h1>
          <p className="text-white/60 text-sm mb-6">
            A critical application error occurred.
          </p>
          <button
            onClick={() => reset()}
            className="px-6 py-3 bg-[#FF2D75] text-white font-semibold rounded-full hover:opacity-90 transition-opacity"
          >
            Refresh Application
          </button>
        </div>
      </body>
    </html>
  );
}
