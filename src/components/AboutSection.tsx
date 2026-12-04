import { BarChart3, BrainCircuit, Code2, Cpu } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS, type AboutHighlight } from '../data/portfolioData';

function HighlightIcon({ name }: { name: AboutHighlight['iconName'] }) {
  switch (name) {
    case 'brain':
      return <BrainCircuit className="h-5 w-5 text-blue-400" aria-hidden="true" />;
    case 'code':
      return <Code2 className="h-5 w-5 text-violet-400" aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className="h-5 w-5 text-blue-400" aria-hidden="true" />;
    case 'cpu':
      return <Cpu className="h-5 w-5 text-violet-400" aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Narrative */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              About Me
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right column: 2x2 Focus Areas */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-slate-700"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0b1222]">
                    <HighlightIcon name={item.iconName} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
