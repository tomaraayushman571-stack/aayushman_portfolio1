import { useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="about" aria-labelledby="about-heading" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Studio Portrait Column */}
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28 max-w-sm mx-auto lg:mx-0 w-full"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-white/12 bg-[#0E1016]/95 aspect-[3/4]">
              {photoFailed ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#121621] p-6 text-center">
                  <span className="font-display text-3xl font-bold text-[#F4F5F7]">AT</span>
                  <span className="mt-2 text-xs text-[#98A2B3]">{PROFILE.name}</span>
                </div>
              ) : (
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.photoAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setPhotoFailed(true)}
                  className="w-full h-full object-cover object-[50%_18%] brightness-[0.95] contrast-[1.03] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              )}

              {/* Subtle measured dark scrim so the portrait integrates seamlessly into the obsidian palette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080B]/88 via-[#07080B]/10 to-black/15"
              />

              <figcaption className="absolute inset-x-0 bottom-0 p-5 space-y-1">
                <p className="font-display text-lg font-semibold text-[#F4F5F7]">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-[#C2C9D6]">
                  CS [AI] · Vedam School of Technology · ADYPU
                </p>
              </figcaption>
            </div>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-10"
          >
            <div className="space-y-4">
              <p className="font-mono text-xs tabular-nums text-[#60A5FA]">01 · About Me</p>
              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F5F7]"
              >
                Curious builder focused on real-world AI, Cyber Security, and product craft.
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[#C2C9D6] max-w-2xl">
              <p>{PROFILE.bioLead}</p>
              <p>{PROFILE.bioGoal}</p>
            </div>

            {/* Academic Foundation — Single-elevation cards with hairline borders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {PROFILE.education.map((edu) => (
                <article
                  key={edu.institution}
                  className="rounded-2xl border border-white/10 bg-[#0E1016]/90 p-6 space-y-3"
                >
                  <p className="font-mono text-xs tabular-nums text-[#98A2B3]">{edu.period}</p>
                  <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                    {edu.institution}
                  </h3>
                  <p className="text-sm font-medium text-[#60A5FA]">{edu.program}</p>
                  <p className="text-sm leading-relaxed text-[#A5AEBD]">{edu.focus}</p>
                </article>
              ))}
            </div>

            {/* Quiet discipline summary separated by hairline */}
            <div className="border-t border-white/10 pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-semibold text-[#F4F5F7]">
                  AI & Coding
                </h3>
                <p className="text-sm leading-relaxed text-[#98A2B3]">
                  Turning theoretical algorithms into tangible, interactive software tools.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-semibold text-[#F4F5F7]">
                  Cyber Security
                </h3>
                <p className="text-sm leading-relaxed text-[#98A2B3]">
                  Understanding network defense, cryptography hygiene, and secure web patterns.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-semibold text-[#F4F5F7]">
                  Team Collaboration
                </h3>
                <p className="text-sm leading-relaxed text-[#98A2B3]">
                  Building alongside peers in group sprints where design and engineering meet.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
