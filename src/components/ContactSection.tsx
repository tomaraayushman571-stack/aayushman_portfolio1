import { useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  // Form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = surfaceRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handleCopy = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const el = document.createElement('textarea');
      el.value = value;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setFormError('Please fill in your name, email address, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setSubmitted(true);

    // Prepare direct mailto draft handoff without using window.open (iFrame safe)
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMsg}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          ref={surfaceRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0E1016]/94 p-6 sm:p-10 lg:p-14"
        >
          {/* Interactive Cursor-Tracked Architectural Spotlight Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(59, 130, 246, 0.16), rgba(214, 195, 163, 0.05) 40%, transparent 70%)`,
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Direct Contact Channels */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs tabular-nums text-[#60A5FA]">04 · Contact</p>
                <h2
                  id="contact-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F5F7]"
                >
                  Let’s build something impactful together.
                </h2>
                <p className="text-base leading-relaxed text-[#B4BCC9]">
                  Whether you have a question, an internship or project collaboration in AI, Cyber
                  Security, or Web Development, or just want to connect — feel free to reach out
                  directly.
                </p>
              </div>

              {/* Actionable Contact Directory (Single elevation, clean hairlines, custom cursor labels) */}
              <div className="divide-y divide-white/10 border-y border-white/10">
                {/* Email Row */}
                <div className="py-4 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="contact"
                    data-cursor-label="Email"
                    className="group flex items-center gap-3.5 min-w-0"
                  >
                    <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#98A2B3]">Email</p>
                      <p className="text-sm sm:text-base font-medium text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    data-cursor="copy"
                    data-cursor-label={copiedKey === 'email' ? 'Copied' : 'Copy'}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#D0D5DD] hover:text-white border border-white/10 hover:border-white/25 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <div className="py-4 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={PROFILE.phoneHref}
                    data-cursor="contact"
                    data-cursor-label="Call"
                    className="group flex items-center gap-3.5"
                  >
                    <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#98A2B3]">Phone</p>
                      <p className="font-mono text-sm sm:text-base tabular-nums font-medium text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                        {PROFILE.phoneDisplay}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                    data-cursor="copy"
                    data-cursor-label={copiedKey === 'phone' ? 'Copied' : 'Copy'}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#D0D5DD] hover:text-white border border-white/10 hover:border-white/25 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn Row */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="contact"
                  data-cursor-label="Open"
                  className="group py-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#98A2B3]">LinkedIn</p>
                    <p className="text-sm sm:text-base font-medium text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors truncate">
                      {PROFILE.linkedinDisplay}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#98A2B3] group-hover:text-[#60A5FA] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                {/* Instagram Row */}
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="contact"
                  data-cursor-label="Open"
                  className="group py-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#98A2B3]">Instagram</p>
                    <p className="text-sm sm:text-base font-medium text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                      {PROFILE.instagramHandle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#98A2B3] group-hover:text-[#60A5FA] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Message Composer */}
            <div className="lg:col-span-6">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#D0D5DD]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Alex Rivera"
                    className="w-full h-12 rounded-xl border border-white/12 bg-[#07080B]/90 px-4 text-sm text-[#F4F5F7] placeholder:text-[#667085] focus:border-[#3B82F6] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#D0D5DD]">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="alex@example.com"
                    className="w-full h-12 rounded-xl border border-white/12 bg-[#07080B]/90 px-4 text-sm text-[#F4F5F7] placeholder:text-[#667085] focus:border-[#3B82F6] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#D0D5DD]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Share a project idea, collaboration opportunity, or question..."
                    className="w-full rounded-xl border border-white/12 bg-[#07080B]/90 p-4 text-sm text-[#F4F5F7] placeholder:text-[#667085] focus:border-[#3B82F6] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
                    {formError}
                  </p>
                )}

                {submitted && (
                  <p role="status" className="text-xs font-medium text-[#93C5FD]">
                    Draft opened for {PROFILE.email}. You can also copy my email or call directly on
                    the left.
                  </p>
                )}

                <button
                  type="submit"
                  data-cursor="contact"
                  data-cursor-label="Send"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
