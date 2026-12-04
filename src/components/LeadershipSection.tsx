import { HeartHandshake } from 'lucide-react';
import { LEADERSHIP_DATA } from '../data/portfolioData';

export function LeadershipSection() {
  return (
    <section id="leadership" className="border-b border-slate-800/70 bg-[#080d18] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-7 sm:p-10 backdrop-blur-sm">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#0b1222] text-blue-400">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                {LEADERSHIP_DATA.heading}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {LEADERSHIP_DATA.narrative}
              </p>
            </div>

            <div className="lg:col-span-5 border-t border-slate-800/80 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                Core Qualities Demonstrated
              </h3>

              <ul className="mt-4 divide-y divide-slate-800/70">
                {LEADERSHIP_DATA.qualities.map((quality, index) => (
                  <li
                    key={quality}
                    className="flex items-center justify-between py-3 text-sm font-medium text-slate-100"
                  >
                    <span>{quality}</span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
