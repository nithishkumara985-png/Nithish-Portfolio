import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-slate-800/70 bg-[#080d18] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Education
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Academic foundation in artificial intelligence, machine learning, and core computing.
          </p>
        </div>

        <div className="mt-10 relative pl-7 sm:pl-10">
          {/* Hairline vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/70 via-violet-500/50 to-slate-800 sm:left-3.5"
          />

          <div className="space-y-8">
            {EDUCATION_DATA.map((entry) => (
              <article
                key={entry.degree}
                className="relative rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 sm:p-8 backdrop-blur-sm"
              >
                {/* Timeline marker */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 flex h-5 w-5 items-center justify-center rounded-full border border-blue-500/60 bg-[#080d18] sm:-left-[34px]"
                >
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#0b1222] text-blue-400">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {entry.degree}
                      </h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                        <span className="font-medium text-blue-300">{entry.institution}</span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                          {entry.location}
                        </span>
                      </p>
                    </div>
                  </div>

                  <p className="font-mono text-xs font-medium text-violet-300 tabular-nums shrink-0 sm:pt-1">
                    {entry.status}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5 text-sm leading-relaxed text-slate-300">
                  {entry.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
