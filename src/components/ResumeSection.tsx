import { useEffect, useState } from 'react';
import { AlertCircle, Download, Eye, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type ResumeStatus = 'idle' | 'checking' | 'missing';

export function ResumeSection() {
  const [status, setStatus] = useState<ResumeStatus>('idle');
  const [viewerOpen, setViewerOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setViewerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const verifyResumePdfExists = async (): Promise<boolean> => {
    setStatus('checking');
    try {
      const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';
      if (response.ok && contentType.toLowerCase().includes('application/pdf')) {
        setStatus('idle');
        return true;
      }
    } catch {
      // Fall through to missing state
    }
    setStatus('missing');
    return false;
  };

  const handleDownloadResume = async () => {
    const exists = await verifyResumePdfExists();
    if (!exists) {
      return;
    }
    const anchor = document.createElement('a');
    anchor.href = PROFILE.resumePath;
    anchor.download = PROFILE.resumeFileName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleViewResume = async () => {
    const exists = await verifyResumePdfExists();
    if (!exists) {
      return;
    }
    setViewerOpen(true);
  };

  return (
    <section id="resume" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/75 via-[#0c1428]/80 to-[#14102c]/70 p-7 sm:p-10 backdrop-blur-sm">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#0b1222] text-violet-400">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                My Resume
              </h2>

              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Explore my academic background, technical skills, projects, and certifications in my resume.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={handleDownloadResume}
                disabled={status === 'checking'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-all duration-150 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{status === 'checking' ? 'Checking PDF...' : 'Download Resume'}</span>
              </button>

              <button
                type="button"
                onClick={handleViewResume}
                disabled={status === 'checking'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/90 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800 disabled:opacity-60 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Eye className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </div>
          </div>

          {status === 'missing' && (
            <div
              role="status"
              className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              <div>
                <p className="font-medium text-amber-100">
                  Resume PDF is not uploaded yet.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-amber-200/85">
                  Add your PDF file at{' '}
                  <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-amber-100">
                    public{PROFILE.resumePath}
                  </code>{' '}
                  to enable instant viewing and downloading without modifying any code.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Embedded PDF Viewer Modal */}
      {viewerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setViewerOpen(false)}
        >
          <div
            className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <span className="font-display text-sm font-semibold text-white">
                {PROFILE.fullName} — Resume
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setViewerOpen(false)}
                  aria-label="Close resume viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <iframe
              src={PROFILE.resumePath}
              title={`${PROFILE.fullName} Resume PDF`}
              className="h-full w-full flex-1 bg-slate-950"
            />
          </div>
        </div>
      )}
    </section>
  );
}
