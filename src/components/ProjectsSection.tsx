import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import {
  PROFILE,
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { MediaImage } from './MediaImage';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'IoT & Embedded Systems',
  'Web Development',
  'Mobile Application Development',
];

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [repoNoticeProjectId, setRepoNoticeProjectId] = useState<string | null>(null);

  const visibleProjects =
    selectedFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === selectedFilter);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleGitHubClick = (project: ProjectItem) => {
    if (project.githubRepoUrl) {
      return;
    }
    setRepoNoticeProjectId((prev) => (prev === project.id ? null : project.id));
  };

  return (
    <section id="projects" className="border-b border-slate-800/70 bg-[#080d18] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              My Projects
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Practical applications spanning embedded hardware, web platforms, and mobile productivity tools.
            </p>
          </div>

          {/* Interactive category filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800/90 bg-slate-900/70 p-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = selectedFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFilter(option)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const showRepoNotice = repoNoticeProjectId === project.id;
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur-sm transition-colors duration-200 hover:border-slate-700"
              >
                {/* 4:3 Project Thumbnail */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-[#070b14] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400"
                >
                  <MediaImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b14]/70 via-transparent to-transparent"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-medium text-blue-400">{project.category}</p>

                    <h3 className="mt-2 font-display text-xl font-semibold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    {/* Clean unboxed technology list with typographic separators */}
                    <p className="mt-4 font-mono text-xs text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-800/80">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-200 transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md px-1"
                      >
                        <span>Project Details</span>
                        <ArrowUpRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      </button>

                      {project.githubRepoUrl ? (
                        <a
                          href={project.githubRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/90 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleGitHubClick(project)}
                          aria-expanded={showRepoNotice}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/90 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </button>
                      )}
                    </div>

                    {showRepoNotice && !project.githubRepoUrl && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#070b14]/90 px-3.5 py-2.5 text-xs text-slate-300">
                        <span>Repository link not yet published separately.</span>
                        <a
                          href={PROFILE.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0"
                        >
                          <span>GitHub Profile</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0b1120] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#070b14]/85 text-slate-200 backdrop-blur-sm transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-800 bg-[#070b14]">
              <MediaImage
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fallbackTitle={activeProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-blue-400">{activeProject.category}</p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-white"
              >
                {activeProject.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                  Key Implementation Highlights
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {activeProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-slate-400">
                  {activeProject.technologies.join(' · ')}
                </p>

                <a
                  href={activeProject.githubRepoUrl ?? PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{activeProject.githubRepoUrl ? 'View Repository' : 'Visit GitHub Profile'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
