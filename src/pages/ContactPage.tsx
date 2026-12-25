import { type FormEvent, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Github,
  Info,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Seo } from '../components/Seo';
import { EditorialButton, EditorialExternalButton } from '../components/Button';
import { Reveal, SplitReveal } from '../components/MotionPrimitives';

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  honey: string;
};

type FormErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; sentFrom: string }
  | { kind: 'activation'; payload: FormValues }
  | { kind: 'error'; detail: string; payload: FormValues };

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT || `https://formsubmit.co/ajax/${PROFILE.email}`;

function validateFields(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, you@example.com).';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (values.message.trim().length < 15) {
    errors.message = 'Please write a message of at least 15 characters.';
  }
  return errors;
}

function buildGmailHref(payload?: FormValues) {
  const base = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;
  if (!payload) return base;
  const body = `Hi Gopika,\n\n${payload.message}\n\n— ${payload.name} (${payload.email})`;
  return `${base}&su=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactPage() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honey: '',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormErrors, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitState.kind !== 'idle' && submitState.kind !== 'submitting') {
      setSubmitState({ kind: 'idle' });
    }
    if (field !== 'honey' && errors[field]) {
      const nextErrors = validateFields(next);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof FormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateFields(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateFields(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validation);

    const firstInvalid = (['name', 'email', 'subject', 'message'] as const).find(
      (k) => validation[k],
    );
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Silent drop for spam bots filling hidden honeypot field
    if (values.honey.trim().length > 0) {
      return;
    }

    const payload = { ...values };
    setSubmitState({ kind: 'submitting' });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name.trim(),
          email: payload.email.trim(),
          subject: payload.subject.trim(),
          message: payload.message.trim(),
          _subject: `Portfolio Message: ${payload.subject.trim()}`,
          _template: 'table',
          _honey: '',
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
        ok?: boolean;
      } | null;

      const isConfirmed =
        response.ok &&
        Boolean(
          data &&
            (data.success === true ||
              String(data.success).toLowerCase() === 'true' ||
              data.ok === true),
        );

      if (isConfirmed) {
        setSubmitState({ kind: 'success', sentFrom: payload.email.trim() });
        setValues({ name: '', email: '', subject: '', message: '', honey: '' });
        setTouched({});
        setErrors({});
        return;
      }

      const apiMessage = data?.message ?? '';
      if (/activat/i.test(apiMessage)) {
        setSubmitState({ kind: 'activation', payload });
        return;
      }

      setSubmitState({
        kind: 'error',
        detail:
          apiMessage ||
          'The email service could not confirm delivery right now. Please try again or use your email app below.',
        payload,
      });
    } catch {
      setSubmitState({
        kind: 'error',
        detail:
          'Could not reach the email service (network or blocker issue). You can send the same message directly via email or copy it below.',
        payload,
      });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const copyFallbackMessage = async (payload: FormValues) => {
    const text = `Subject: ${payload.subject}\nFrom: ${payload.name} <${payload.email}>\n\n${payload.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      setCopiedMessage(false);
    }
  };

  const isSubmitting = submitState.kind === 'submitting';

  return (
    <>
      <Seo
        title="Contact — Gopika - Portfolio"
        description="Get in touch with Gopika S for software engineering internships, collaborations, and project discussions."
      />

      <section className="paper-grain border-b border-burgundy/20 bg-cream pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            Get In Touch / 06
          </p>
          <SplitReveal
            as="h1"
            text="CONTACT"
            immediate
            stagger={0.04}
            className="mt-3 font-poster text-[clamp(3.2rem,10vw,7.4rem)] uppercase leading-[0.88] text-burgundy"
          />
          <p className="mt-4 max-w-2xl font-serif text-2xl italic leading-snug text-ink sm:text-3xl">
            Have an Idea? Let&apos;s Build Something.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          {/* Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="on-burgundy bg-burgundy p-7 text-cream sm:p-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-muted">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium uppercase tracking-wide text-cream">
                  Reach Gopika
                </h2>

                <div className="mt-7 space-y-5 border-t border-cream/20 pt-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream-muted">
                      Email
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3">
                      <a
                        href={buildGmailHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 break-all text-base font-medium text-cream hover:underline"
                      >
                        <Mail className="h-4 w-4 shrink-0" />
                        {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-1.5 border border-cream/35 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cream transition-colors hover:bg-cream hover:text-burgundy cursor-pointer"
                      >
                        {copiedEmail ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copiedEmail ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream-muted">
                      Location
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-2 text-base text-cream">
                      <MapPin className="h-4 w-4 shrink-0" />
                      {PROFILE.location}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-cream/20 pt-5">
                    <a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-cream/25 px-4 py-3 text-sm text-cream transition-colors hover:bg-cream hover:text-burgundy"
                    >
                      <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-cream/25 px-4 py-3 text-sm text-cream transition-colors hover:bg-cream hover:text-burgundy"
                    >
                      <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
                        <Github className="h-4 w-4" />
                        GitHub
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={PROFILE.links.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-cream/25 px-4 py-3 text-sm text-cream transition-colors hover:bg-cream hover:text-burgundy"
                    >
                      <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
                        <Code2 className="h-4 w-4" />
                        LeetCode
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Connected Validated Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="border border-burgundy/25 bg-cream-soft p-6 sm:p-10">
                <h2 className="font-display text-3xl font-medium uppercase tracking-wide text-burgundy">
                  Send a Message
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Messages submitted here are delivered directly to{' '}
                  <strong className="text-ink">{PROFILE.email}</strong> via FormSubmit.
                </p>

                <form
                  ref={formRef}
                  noValidate
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                  aria-label="Contact message form"
                >
                  {/* Spam honeypot (hidden from users and assistive tech) */}
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="contact-company">Leave this field empty</label>
                    <input
                      id="contact-company"
                      name="_honey"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.honey}
                      onChange={(e) => handleChange('honey', e.target.value)}
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
                      >
                        Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(touched.name && errors.name)}
                        aria-describedby={touched.name && errors.name ? 'error-name' : undefined}
                        className="editorial-input w-full border border-burgundy/35 bg-cream px-4 py-3 text-ink focus:border-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                      />
                      {touched.name && errors.name && (
                        <p
                          id="error-name"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-burgundy"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
                      >
                        Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={touched.email && errors.email ? 'error-email' : undefined}
                        className="editorial-input w-full border border-burgundy/35 bg-cream px-4 py-3 text-ink focus:border-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                      />
                      {touched.email && errors.email && (
                        <p
                          id="error-email"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-burgundy"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
                    >
                      Subject <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      onBlur={() => handleBlur('subject')}
                      aria-invalid={Boolean(touched.subject && errors.subject)}
                      aria-describedby={
                        touched.subject && errors.subject ? 'error-subject' : undefined
                      }
                      className="editorial-input w-full border border-burgundy/35 bg-cream px-4 py-3 text-ink focus:border-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                    />
                    {touched.subject && errors.subject && (
                      <p
                        id="error-subject"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-burgundy"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
                    >
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={
                        touched.message && errors.message ? 'error-message' : undefined
                      }
                      className="editorial-input w-full border border-burgundy/35 bg-cream px-4 py-3 text-ink focus:border-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                    />
                    {touched.message && errors.message && (
                      <p
                        id="error-message"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-burgundy"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <EditorialButton type="submit" variant="primary" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </EditorialButton>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Delivered to {PROFILE.email}
                    </span>
                  </div>
                </form>

                {/* Honest live status feedback panel */}
                {submitState.kind === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-8 border border-[#2f5e3e] bg-[#eef5ef] p-6 text-ink"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2f5e3e]" />
                      <div>
                        <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-[#1f452b]">
                          Message Sent
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink">
                          Thank you! Your message has been sent to <strong>{PROFILE.email}</strong>.
                          Replies will go to <strong>{submitState.sentFrom}</strong>.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {submitState.kind === 'activation' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-8 border border-burgundy bg-cream p-6"
                  >
                    <div className="flex items-start gap-3">
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                      <div>
                        <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-burgundy">
                          One-Time Form Activation Needed
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink">
                          FormSubmit has sent a one-time activation link to{' '}
                          <strong>{PROFILE.email}</strong>. Once activated from that email, all
                          future submissions deliver directly. In the meantime, you can send this
                          message directly via your email app or copy it below.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <EditorialExternalButton
                            href={buildGmailHref(submitState.payload)}
                            variant="primary"
                          >
                            <Mail className="h-4 w-4" />
                            Open in Gmail
                          </EditorialExternalButton>
                          <EditorialButton
                            onClick={() => copyFallbackMessage(submitState.payload)}
                            variant="outline"
                          >
                            {copiedMessage ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                            {copiedMessage ? 'Message Copied' : 'Copy Message'}
                          </EditorialButton>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {submitState.kind === 'error' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-8 border border-burgundy bg-[#f9ebe9] p-6"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                      <div>
                        <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-burgundy">
                          Delivery Failed
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink">
                          {submitState.detail}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <EditorialExternalButton
                            href={buildGmailHref(submitState.payload)}
                            variant="primary"
                          >
                            <Mail className="h-4 w-4" />
                            Open in Gmail
                          </EditorialExternalButton>
                          <EditorialButton
                            onClick={() => copyFallbackMessage(submitState.payload)}
                            variant="outline"
                          >
                            {copiedMessage ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                            {copiedMessage ? 'Message Copied' : 'Copy Message'}
                          </EditorialButton>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
