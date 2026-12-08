import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

const HERO_PILLARS = [
  { label: 'Program', value: 'Computer Science [AI]' },
  { label: 'Institutions', value: 'Vedam School of Tech · ADYPU' },
  { label: 'Focus', value: 'Cyber Security & Web Dev' },
  { label: 'Goal', value: 'AI & Product Engineering' },
];

const MARQUEE_ITEMS = [
  'Artificial Intelligence',
  'Cyber Security',
  'Web Development',
  'Java & JavaScript',
  'Product Design',
  'Collaborative Teamwork',
];

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative z-10 min-h-screen flex flex-col justify-between pt-28 pb-12"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 flex-1 flex flex-col justify-center">
        {/* Asymmetric Split: Left editorial typography, right open stage for the live 3D sculpture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-8 lg:py-16">
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-white/15 bg-[#0E1016] shrink-0">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.photoAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_22%] brightness-[0.96] contrast-[1.03]"
                />
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#98A2B3] tracking-wide leading-snug">
                <span className="text-[#F4F5F7]">{PROFILE.name}</span>
                <span aria-hidden="true" className="mx-2 text-white/30">
                  ·
                </span>
                <span>Computer Science [AI]</span>
                <span aria-hidden="true" className="mx-2 text-white/30">
                  ·
                </span>
                <span>Vedam School of Technology &amp; ADYPU</span>
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-tight text-[#F4F5F7] leading-[1.06]"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.35rem)' }}
            >
              Engineering intelligent products across AI, security, and the web.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#B4BCC9]"
            >
              Hi, I am <strong className="font-semibold text-[#F4F5F7]">{PROFILE.name}</strong> — a
              Computer Science [AI] student passionate about building real-world software, exploring
              cybersecurity systems, and collaborating with teams on meaningful products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-5 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#D0D5DD] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right column intentionally kept open so the 3D Orbital Monolith frames the viewport cleanly */}
          <div className="hidden lg:block lg:col-span-5 h-72" aria-hidden="true" />
        </div>

        {/* Full-width 4-column structured credential strip below the hero split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/10 pt-8"
        >
          {HERO_PILLARS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="text-xs font-medium text-[#98A2B3]">{item.label}</p>
              <p className="text-sm sm:text-base font-medium text-[#F4F5F7]">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle architectural marquee divider */}
      <div
        aria-hidden="true"
        className="mt-12 w-full overflow-hidden border-y border-white/8 bg-[#0A0C12]/80 py-3.5"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 text-xs sm:text-sm text-[#98A2B3]">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="flex items-center gap-8 whitespace-nowrap">
                  <span>{item}</span>
                  <span className="text-white/25">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
