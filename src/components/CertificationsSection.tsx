import { Award } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';

export function CertificationsSection() {
  return (
    <section id="certifications" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Certifications
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Verified coursework and structured learning across algorithms, Python data science, and venture fundamentals.
          </p>
        </div>

        <div className="mt-10 relative pl-7 sm:pl-10">
          {/* Hairline vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/70 via-violet-500/40 to-slate-800 sm:left-3.5"
          />

          <div className="space-y-5">
            {CERTIFICATIONS_DATA.map((cert) => (
              <article
                key={cert.id}
                className="relative rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 sm:p-6 backdrop-blur-sm transition-colors duration-200 hover:border-slate-700"
              >
                <div
                  aria-hidden="true"
                  className="absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-violet-500/50 bg-[#070b14] sm:-left-[34px]"
                >
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#0b1222] text-violet-400">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">{cert.issuer}</p>
                    </div>
                  </div>

                  <p className="font-mono text-xs font-medium text-blue-300 tabular-nums shrink-0 sm:pt-1">
                    {cert.dateOrScore}
                  </p>
                </div>

                {cert.description && (
                  <p className="mt-3.5 border-t border-slate-800/70 pt-3.5 text-sm leading-relaxed text-slate-400 sm:pl-12">
                    {cert.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
