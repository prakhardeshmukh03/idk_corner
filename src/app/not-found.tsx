import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-pink/20 rounded-full blur-3xl" />

      <div className="relative z-10 text-center container-custom">
        <h1 className="text-8xl sm:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-pink via-purple-400 to-cyan-400 drop-shadow-[0_0_20px_rgba(255,45,117,0.6)]">
          404
        </h1>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 tracking-tight">
          OOPS, THIS PAGE LOST ITS GLOW
        </h2>
        <p className="text-white/60 mt-3 max-w-md mx-auto text-sm">
          Looks like this route doesn&apos;t exist. Let&apos;s get you back to our custom neon signs.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-primary px-8 py-3">
            Go Back Home
          </Link>
          <Link href="/shop" className="btn-secondary px-8 py-3">
            Explore Neon Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
