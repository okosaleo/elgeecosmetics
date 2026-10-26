// app/loading.tsx
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#faf7f4] text-[#2b2523]"
    >
      <style>{`
        @keyframes elgee-sweep {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        @keyframes elgee-rise {
          0%   { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .elgee-rise  { animation: elgee-rise 0.7s ease-out both; }
        .elgee-sweep { animation: elgee-sweep 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .elgee-rise, .elgee-sweep { animation: none; }
        }
      `}</style>

      <div className="elgee-rise flex flex-col items-center">
        <h1
          className="pl-[0.35em] text-4xl font-light tracking-[0.35em] sm:text-5xl"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, 'Times New Roman', serif" }}
        >
          ELGEE
        </h1>

        <p className="mt-2 pl-[0.5em] text-[0.65rem] uppercase tracking-[0.5em] text-[#9a8478]">
          Cosmetics
        </p>

        <div className="relative mt-8 h-px w-40 overflow-hidden bg-[#e6dcd4]">
          <span className="elgee-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#b08d6e] to-transparent" />
        </div>
      </div>

      <span className="sr-only">Loading</span>
    </div>
  );
}