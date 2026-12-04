import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MediaImage } from './MediaImage';

interface HeroProps {
  onExploreWork: () => void;
  onJumpToResume: () => void;
}

export function Hero({ onExploreWork, onJumpToResume }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-grid-surface"
    >
      {/* Subtle ambient deep blue and violet radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-600/15 blur-[110px] ambient-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/6 h-80 w-80 rounded-full bg-violet-600/15 blur-[120px] ambient-drift"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left column: Typographic hierarchy & primary actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm sm:text-base font-medium tracking-wide text-blue-400">
              {PROFILE.title}
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1] [text-wrap:balance]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
                {PROFILE.fullName}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-all duration-150 hover:from-blue-500 hover:to-violet-500 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b14]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/90 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800/80 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b14]"
              >
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                Download Resume
              </button>
            </div>

            <div className="mt-8 flex items-center gap-5 pt-6 border-t border-slate-800/80">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nithish Kumar A on GitHub"
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md px-1"
              >
                <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <span aria-hidden="true" className="text-slate-700">
                /
              </span>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nithish Kumar A on LinkedIn"
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md px-1"
              >
                <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right column: Matching-height developer architecture visual */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/60 shadow-2xl shadow-black/50">
              <MediaImage
                src={PROFILE.heroImage}
                alt="Abstract neural architecture and embedded microcontroller circuit visualization"
                fallbackTitle="AI, Machine Learning & Embedded Engineering"
                className="h-72 w-full object-cover sm:h-88 lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b14]/65 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-width profile context strip below the split */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <p className="text-xs font-medium text-slate-400">University</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-100">
              REVA University, Bengaluru
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Degree Focus</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-100">
              B.Tech in AI &amp; Machine Learning
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Core Domains</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-100">
              Web · Data Science · IoT
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Academic Standing</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-100 tabular-nums">
              3rd Semester (Ongoing)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
