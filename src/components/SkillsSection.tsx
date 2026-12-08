import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../data/portfolioData';

export default function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedSkill = SKILLS[activeIndex];

  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs tabular-nums text-[#60A5FA]">03 · Capabilities</p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F5F7]"
            >
              Core languages, design craft, and collaborative engineering skills.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-[#98A2B3]">
              Select any capability below to inspect how I apply it across Computer Science [AI]
              coursework, cybersecurity explorations, and group web products.
            </p>
          </div>
        </div>

        {/* 6-Skill Architectural Grid: Java, HTML, CSS, JavaScript, Teamwork, Design */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((skill, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.button
                key={skill.name}
                type="button"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`text-left rounded-2xl border p-6 sm:p-7 transition-colors duration-200 flex flex-col justify-between gap-5 ${
                  isActive
                    ? 'border-[#3B82F6] bg-[#131826]/95'
                    : 'border-white/10 bg-[#0E1016]/90 hover:border-white/25'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tabular-nums text-[#60A5FA]">
                      {skill.index}
                    </span>
                    <span className="text-xs text-[#98A2B3]">{skill.domain}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F4F5F7]">{skill.name}</h3>
                  <p className="text-sm leading-relaxed text-[#A5AEBD]">{skill.description}</p>
                </div>

                <p className="text-xs text-[#98A2B3] pt-4 border-t border-white/8">
                  {skill.appliedIn}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Focused Skill Application Readout */}
        <div className="rounded-2xl border border-white/10 bg-[#0E1016]/92 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs text-[#98A2B3]">
              Active Focus · <span className="text-[#D6C3A3]">{selectedSkill.domain}</span>
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F5F7]">
              {selectedSkill.index} {selectedSkill.name} in practice
            </h3>
            <p className="text-sm text-[#B4BCC9] max-w-2xl">{selectedSkill.description}</p>
          </div>
          <div className="md:text-right shrink-0 space-y-1">
            <p className="text-xs text-[#98A2B3]">Primary Application</p>
            <p className="text-sm font-medium text-[#F4F5F7] max-w-xs">{selectedSkill.appliedIn}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
