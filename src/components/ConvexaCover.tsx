import { useState } from 'react';

export function ConvexaCover() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <a
      href="https://convexa.researchonline.ca"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Play Convexa Math Composition Deckbuilder"
      className="group relative block w-full sm:w-56 aspect-[16/10] shrink-0 rounded-md overflow-hidden border border-slate-200 bg-[#040712] shadow-xs transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800"
    >
      {/* Real Convexa front-page cosmic artwork (completely static & silent) */}
      {!imageFailed && (
        <img
          src="./convexa-preview.webp"
          alt="Convexa Math Composition Deckbuilder cover"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      )}

      {/* Subtle vignette for crisp legibility over the artwork */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#03050c]/85 via-[#03050c]/35 to-[#03050c]/25"
      />

      {/* Faithful Convexa front-page title lockup */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 text-center select-none">
        <span className="font-serif text-2xl sm:text-[1.65rem] font-medium tracking-tight text-white drop-shadow-sm leading-none">
          Conve<span className="italic text-rose-400">x</span>a
        </span>
        <span className="mt-1.5 font-mono text-[8.5px] uppercase tracking-[0.22em] text-slate-200/90">
          Math Composition Deckbuilder
        </span>
        <span className="mt-2 font-serif italic text-[11px] text-slate-300/80">
          f(g(x))
        </span>
      </div>
    </a>
  );
}
