import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(''), 2000);
    } catch {
      setCopiedField('');
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) {
      next.message = 'Please write a short message.';
    } else if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    return next;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`,
      message: form.message.trim(),
    });
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const buildMailtoHref = () => {
    if (!submittedData) return `mailto:${PROFILE.email}`;
    const body = `Name: ${submittedData.name}\nEmail: ${submittedData.email}\n\n${submittedData.message}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      submittedData.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's"
          highlight="Connect"
          description="Open to entry-level Data Scientist opportunities, internships, and collaborative learning. Reach out directly via email, phone, or the form below."
        />

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Direct contact cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Reveal delay={0}>
              <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/12 text-cyan-300">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-1 block break-all text-sm sm:text-base font-semibold text-white hover:text-cyan-300 transition-colors"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="shrink-0 rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/12 text-purple-300">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        Phone
                      </p>
                      <a
                        href={`tel:${PROFILE.phoneHref}`}
                        className="mt-1 block text-sm sm:text-base font-semibold text-white hover:text-purple-200 transition-colors font-mono"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="shrink-0 rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 transition-colors hover:border-purple-400/40 hover:text-purple-200 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/12 text-blue-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      Location
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Clear honest frontend-only notice */}
            <Reveal delay={200}>
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/[0.06] p-4.5 text-xs sm:text-sm text-slate-300 leading-relaxed flex items-start gap-3">
                <Info className="h-4.5 w-4.5 shrink-0 text-cyan-300 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-cyan-200">Frontend-Only Form:</span> This
                  form validates in your browser and does not store messages on a backend server.
                  After submitting, you can launch your email app with the message pre-filled.
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Form */}
          <Reveal delay={90} className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h3 className="text-xl font-bold text-white">Send a Message</h3>
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-300">
                  Frontend Only
                </span>
              </div>

              {submittedData ? (
                <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.08] p-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-emerald-300"
                    aria-hidden="true"
                  />
                  <h4 className="mt-3 text-lg font-bold text-white">
                    Message prepared (Frontend Demo)
                  </h4>
                  <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{submittedData.name}</strong>. Because
                    this site has no backend server, no email was sent automatically. Click below
                    to send it directly via your email client.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-5 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-[0.14em] text-slate-300 mb-2"
                      >
                        Your Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Recruiter / Hiring Manager"
                        className={`w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 ${
                          errors.name ? 'border-rose-400/70' : 'border-white/12'
                        }`}
                      />
                      {errors.name ? (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono uppercase tracking-[0.14em] text-slate-300 mb-2"
                      >
                        Email Address <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className={`w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 ${
                          errors.email ? 'border-rose-400/70' : 'border-white/12'
                        }`}
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono uppercase tracking-[0.14em] text-slate-300 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Internship / Data Science Opportunity"
                      className="w-full rounded-xl border border-white/12 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-[0.14em] text-slate-300 mb-2"
                    >
                      Message <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Hi Durga Prasad, I'd like to discuss an opportunity..."
                      className={`w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors resize-y focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 ${
                        errors.message ? 'border-rose-400/70' : 'border-white/12'
                      }`}
                    />
                    {errors.message ? (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(56,189,248,0.6)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Prepare Message
                    </button>

                    <span className="text-xs text-slate-500">
                      Connect EmailJS or Formspree later for live delivery.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
