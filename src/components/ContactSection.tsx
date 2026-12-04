import { type FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedDraft, setValidatedDraft] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please enter a message.';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (validatedDraft) {
      setValidatedDraft(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedDraft(null);
      return;
    }

    setErrors({});
    setValidatedDraft({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
  };

  const buildMailtoHref = (draft: FormValues) => {
    const body = `Hi Nithish,\n\n${draft.message}\n\nBest regards,\n${draft.name}\n${draft.email}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDraft = async () => {
    if (!validatedDraft) return;
    const formatted = `To: ${PROFILE.email}\nSubject: ${validatedDraft.subject}\nFrom: ${validatedDraft.name} (${validatedDraft.email})\n\n${validatedDraft.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            I&apos;m always interested in exploring new opportunities, collaborating on projects, and connecting with people who share an interest in technology.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 sm:p-8 backdrop-blur-sm">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Contact Information
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Reach out directly via email, phone, or social profiles.
              </p>

              <dl className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0b1222] text-blue-400">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">Name</dt>
                    <dd className="mt-0.5 font-medium text-slate-100">{PROFILE.fullName}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0b1222] text-violet-400">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">Location</dt>
                    <dd className="mt-0.5 font-medium text-slate-100">{PROFILE.location}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0b1222] text-blue-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs text-slate-400">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-medium text-slate-100 underline decoration-slate-700 underline-offset-4 transition-colors hover:text-blue-300 hover:decoration-blue-400 break-all"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0b1222] text-violet-400">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">Phone</dt>
                    <dd className="mt-0.5">
                      <a
                        href={PROFILE.phoneHref}
                        className="font-mono font-medium text-slate-100 tabular-nums underline decoration-slate-700 underline-offset-4 transition-colors hover:text-blue-300 hover:decoration-blue-400"
                      >
                        {PROFILE.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0b1222] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0b1222] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 sm:p-8 backdrop-blur-sm">
            <h3 className="font-display text-xl font-semibold text-white">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Complete the fields below to prepare an email addressed directly to Nithish.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-slate-700/90 bg-[#070b14]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-700/90 bg-[#070b14]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                  Subject <span className="text-rose-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Internship inquiry, project collaboration, etc."
                  className="mt-1.5 w-full rounded-lg border border-slate-700/90 bg-[#070b14]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about your opportunity or project..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-slate-700/90 bg-[#070b14]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-all duration-150 hover:from-blue-500 hover:to-violet-500 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Message</span>
                </button>

                <span className="text-xs text-slate-500">
                  Direct email: {PROFILE.email}
                </span>
              </div>
            </form>

            {validatedDraft && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-slate-200"
              >
                <p className="font-medium text-white">
                  Message validated and ready to send.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Because this portfolio is hosted statically without a backend mail server, send your message using your email client or copy the formatted text below.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(validatedDraft)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-slate-500 whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
