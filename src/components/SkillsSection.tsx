import { Cpu, Database, Globe, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

function CategoryIcon({ name }: { name: SkillCategory['iconName'] }) {
  switch (name) {
    case 'terminal':
      return <Terminal className="h-5 w-5 text-blue-400" aria-hidden="true" />;
    case 'globe':
      return <Globe className="h-5 w-5 text-violet-400" aria-hidden="true" />;
    case 'database':
      return <Database className="h-5 w-5 text-blue-400" aria-hidden="true" />;
    case 'cpu':
      return <Cpu className="h-5 w-5 text-violet-400" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Core languages, frameworks, analytical libraries, and embedded hardware tools used across coursework and hands-on builds.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 sm:p-7 backdrop-blur-sm transition-colors duration-200 hover:border-slate-700"
            >
              <div className="flex items-center gap-3.5 pb-5 border-b border-slate-800/80">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#0b1222]">
                  <CategoryIcon name={category.iconName} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2.5 py-1 text-sm text-slate-200"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-violet-400"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
