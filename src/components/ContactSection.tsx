import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import type { SocialLinkItem } from '../data/portfolioConfig';
import {
  AnimatedSketchArrow,
  CollageSticker,
  MarkerUnderline,
  NeonStarburst,
  SketchAsterisk,
  SketchSmiley,
  SketchSparkle,
  TapeStrip,
} from './HandDrawnDoodles';

interface ContactSectionProps {
  socialLinks: SocialLinkItem[];
}

const PROJECT_TYPES = [
  'Brand Identity & Logo Design',
  'Social Media & Marketing Creatives',
  'Instagram Reels & Short-Form Video',
  'Brand Promotional / Product Video',
  'Full Design + Video Direction',
];

export function ContactSection({ socialLinks }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successInfo, setSuccessInfo] = useState<{ referenceId: string; name: string } | null>(
    null
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (trimmedDetails.length < 10) {
      setErrorMessage('Please share at least 10 characters of project details.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          projectType,
          budget: budget.trim(),
          details: trimmedDetails,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error || 'Could not send your inquiry right now. Please try again.'
        );
        return;
      }

      setSuccessInfo({
        referenceId: data.referenceId || 'RECEIVED',
        name: trimmedName,
      });
      setFullName('');
      setEmail('');
      setBudget('');
      setDetails('');
    } catch {
      setErrorMessage('Network error while submitting your inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-swiss-dots relative overflow-hidden bg-[#FFFFFF] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: Oversized Headline, Starburst, Smiley & Hand-Drawn Arrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div className="relative">
              {/* Abstract Neon Green Organic Shape + Starburst Behind Headline */}
              <svg
                viewBox="0 0 260 180"
                className="pointer-events-none absolute -top-6 -left-6 h-40 w-56"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M24 38 C76 4, 198 12, 232 68 C264 122, 186 168, 92 158 C18 150, -12 72, 24 38 Z"
                  fill="#B7FF00"
                />
              </svg>

              <NeonStarburst
                fill="#B7FF00"
                stroke="#111111"
                className="pointer-events-auto absolute -top-4 right-4 hidden h-16 w-16 md:block"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-ui text-xs font-semibold tracking-[0.2em] text-[#111111] uppercase">
                    03 / LET&apos;S COLLABORATE
                  </p>
                  <CollageSticker label="LET'S CREATE TOGETHER" tone="neon" rotate="-2.5deg" />
                </div>

                <h2
                  className="font-display mt-5 text-[clamp(3.25rem,7vw,5.75rem)] leading-[0.88] tracking-tight text-[#111111] uppercase"
                  style={{ textWrap: 'balance' }}
                >
                  HAVE A GOOD
                  <br />
                  <span className="relative inline-block">
                    IDEA?
                    <MarkerUnderline
                      stroke="#B7FF00"
                      className="absolute -bottom-2 left-0 h-4 w-full"
                    />
                  </span>
                </h2>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <p className="font-display inline-block bg-[#111111] px-3 py-1 text-2xl tracking-wide text-[#B7FF00] uppercase md:text-3xl">
                    LET&apos;S MAKE IT HAPPEN.
                  </p>
                  <SketchSmiley
                    stroke="#111111"
                    fill="#B7FF00"
                    className="pointer-events-auto h-12 w-12"
                  />
                </div>

                <p className="font-body mt-6 max-w-md text-base leading-relaxed text-[#111111]/80">
                  Got a project, a creative idea, or a brand that needs a fresh perspective?
                  Let&apos;s create something meaningful together.
                </p>

                {/* Handwritten Notes + Large Hand-Drawn Arrow Pointing Toward Contact Form */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-hand text-2xl font-bold text-[#111111]">
                      Good ideas start with a conversation.
                    </p>
                    <p className="font-hand text-xl text-[#111111]/80">
                      Let&apos;s make something cool!
                    </p>
                  </div>

                  <AnimatedSketchArrow
                    variant="loop-right"
                    stroke="#111111"
                    className="hidden h-14 w-32 lg:block"
                  />
                </div>
              </div>
            </div>

            {/* Social Links Block with Hand-Drawn Corner Accent */}
            <div className="relative mt-10 border-t-2 border-dashed border-[#111111]/25 pt-8">
              <div className="flex items-center justify-between">
                <p className="font-ui text-[11px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase">
                  CONNECT ELSEWHERE
                </p>
                <SketchAsterisk stroke="#111111" className="h-5 w-5" />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="group flex items-center justify-between border-2 border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#B7FF00] hover:shadow-[4px_4px_0px_#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  >
                    <div className="min-w-0">
                      <span className="font-ui block text-xs font-semibold tracking-wider text-[#111111] uppercase">
                        {social.label}
                      </span>
                      <span className="font-body block truncate text-xs text-[#111111]/65">
                        {social.handle}
                      </span>
                    </div>
                    {social.id === 'email' ? (
                      <Mail className="h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#111111] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Scrapbook-Framed Functional Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-7"
          >
            {/* Hand-Drawn Decorative Border Offset + Corner Tape & Sparkle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 hidden border-2 border-dashed border-[#111111]/30 md:block"
            />
            <TapeStrip
              tone="neon"
              className="absolute -top-3 left-8 z-20 -rotate-3 hidden sm:block"
            />
            <TapeStrip
              tone="paper"
              className="absolute -top-3 right-10 z-20 rotate-6 hidden sm:block"
            />
            <SketchSparkle
              fill="#B7FF00"
              stroke="#111111"
              className="pointer-events-auto absolute -right-5 -bottom-5 z-20 hidden h-11 w-11 md:block"
            />

            <div className="relative z-10 border-2 border-[#111111] bg-[#111111] p-6 text-[#FFFFFF] shadow-[10px_10px_0px_#B7FF00] md:p-10">
              {successInfo ? (
                <div className="py-6">
                  <div className="inline-flex items-center gap-2 bg-[#B7FF00] px-3 py-1 font-ui text-xs font-semibold tracking-wider text-[#111111] uppercase">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    INQUIRY SENT
                  </div>
                  <h3 className="font-display mt-5 text-4xl uppercase tracking-tight text-[#FFFFFF]">
                    THANK YOU, {successInfo.name}.
                  </h3>
                  <p className="font-body mt-3 max-w-lg text-base leading-relaxed text-[#FFFFFF]/80">
                    Your project brief has been submitted successfully. Reference ID:{' '}
                    <span className="font-ui tabular-nums font-semibold text-[#B7FF00]">
                      {successInfo.referenceId}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccessInfo(null)}
                    className="font-ui mt-8 inline-flex cursor-pointer items-center gap-2 border-2 border-[#B7FF00] bg-[#B7FF00] px-5 py-3 text-xs font-semibold tracking-widest text-[#111111] uppercase transition-colors hover:bg-[#FFFFFF]"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-4">
                    <span className="font-hand text-2xl text-[#B7FF00]">
                      Fill this in &amp; let&apos;s build something memorable
                    </span>
                    <NeonStarburst
                      fill="#B7FF00"
                      stroke="#111111"
                      className="hidden h-8 w-8 sm:block"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="font-ui block text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="font-body mt-2 w-full border border-[#FFFFFF]/25 bg-[#111111] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:border-[#B7FF00] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="font-ui block text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="font-body mt-2 w-full border border-[#FFFFFF]/25 bg-[#111111] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:border-[#B7FF00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-project-type"
                        className="font-ui block text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase"
                      >
                        Project Type *
                      </label>
                      <select
                        id="contact-project-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="font-body mt-2 w-full border border-[#FFFFFF]/25 bg-[#111111] px-4 py-3 text-sm text-[#FFFFFF] focus:border-[#B7FF00] focus:outline-none"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="font-ui block text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase"
                      >
                        Your Budget <span className="text-[#FFFFFF]/45">(optional)</span>
                      </label>
                      <input
                        id="contact-budget"
                        type="text"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="e.g. $1,500 – $3,000 or ₹50,000+"
                        className="font-body mt-2 w-full border border-[#FFFFFF]/25 bg-[#111111] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:border-[#B7FF00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="font-ui block text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your creative goals, deliverables, timeline, or links..."
                      className="font-body mt-2 w-full border border-[#FFFFFF]/25 bg-[#111111] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:border-[#B7FF00] focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-[#FFFFFF] bg-[#FFFFFF] px-4 py-3 text-xs font-semibold text-[#111111]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <span className="font-ui text-[11px] tracking-wider text-[#FFFFFF]/55 uppercase">
                      Replies within 24–48 hours
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="font-ui group inline-flex cursor-pointer items-center gap-2 border-2 border-[#B7FF00] bg-[#B7FF00] px-6 py-3.5 text-xs font-semibold tracking-widest text-[#111111] uppercase whitespace-nowrap transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:shadow-[4px_4px_0px_#B7FF00] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7FF00]"
                    >
                      {submitting ? 'SENDING...' : 'START A PROJECT'}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
