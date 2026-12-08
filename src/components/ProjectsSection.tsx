import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function ProjectImageFrame({
  src,
  alt,
  title,
  fit = 'cover',
  objectPosition = 'object-center',
}: {
  src: string;
  alt: string;
  title: string;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#121621] p-6 text-center">
        <Layers className="w-8 h-8 text-[#60A5FA] mb-3" aria-hidden="true" />
        <span className="font-display text-lg font-semibold text-[#F4F5F7]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`w-full h-full ${
        fit === 'contain' ? 'object-contain' : `object-cover ${objectPosition}`
      } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
    />
  );
}

function ScrollProjectCard({
  project,
  reversed,
  onSelect,
}: {
  project: ProjectItem;
  reversed: boolean;
  onSelect: (project: ProjectItem, initialSlide?: number) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const slides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.image, alt: project.imageAlt, caption: project.title }];

  const currentSlide = slides[activeSlide] ?? slides[0];
  const hasGallery = slides.length > 1;

  // Scroll-triggered 3D perspective & depth motion per project showcase (compositor-only transforms)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.45, 1], [10, 0, -7]);
  const scale = useTransform(scrollYProgress, [0, 0.38, 0.85, 1], [0.95, 1, 1, 0.97]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const contentY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <div ref={cardRef} style={{ perspective: '1200px' }}>
      <motion.article
        style={{ rotateX, scale, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => onSelect(project, activeSlide)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project, activeSlide);
          }
        }}
        role="button"
        tabIndex={0}
        data-cursor="view"
        data-cursor-label="Inspect"
        aria-label={`Inspect project ${project.title}: ${project.subtitle}`}
        className="group cursor-pointer rounded-2xl border border-white/10 bg-[#0E1016]/92 hover:border-[#3B82F6]/50 transition-colors duration-200 overflow-hidden"
      >
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 items-stretch ${
            reversed ? 'lg:[&>*:first-child]:order-2' : ''
          }`}
        >
          {/* Media Showcase Column */}
          <div className="lg:col-span-7 flex flex-col bg-[#0A0C12]">
            <div className="relative flex-1 overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[360px]">
              <motion.div style={{ y: mediaY }} className="w-full h-[108%] -mt-[4%]">
                <ProjectImageFrame
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  title={project.title}
                  objectPosition={hasGallery ? 'object-top' : 'object-center'}
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07080B]/75 via-transparent to-transparent pointer-events-none"
              />
              {hasGallery && (
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
                  <span className="font-mono text-xs tabular-nums text-[#F4F5F7] bg-[#07080B]/85 px-2.5 py-1 rounded-md border border-white/10 truncate">
                    {currentSlide.caption}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#98A2B3] bg-[#07080B]/85 px-2 py-1 rounded-md border border-white/10 shrink-0">
                    {activeSlide + 1} / {slides.length}
                  </span>
                </div>
              )}
            </div>

            {/* Interactive Multi-Screen Thumbnail Strip for Multi-Screenshot Projects */}
            {hasGallery && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="grid grid-cols-4 gap-2 p-3 border-t border-white/8 bg-[#0B0D14]"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Preview ${slide.caption}`}
                      aria-pressed={isActive}
                      className={`relative aspect-[16/10] overflow-hidden rounded-lg border transition-colors ${
                        isActive
                          ? 'border-[#3B82F6] opacity-100'
                          : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Editorial Narrative Column */}
          <motion.div
            style={{ y: contentY }}
            className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              {/* Zero-Pill clean unboxed metadata with typographic separators */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#98A2B3] font-mono tabular-nums">
                <span className="text-[#60A5FA]">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span className="font-sans">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F5F7] group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base font-medium text-[#D6C3A3]">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#A5AEBD]">
                {project.summary}
              </p>
            </div>

            <div className="space-y-5 pt-4 border-t border-white/8">
              {/* Stack rendered as clean inline unboxed text */}
              <p className="text-xs leading-relaxed text-[#98A2B3]">
                {project.stack.join(' · ')}
              </p>

              {/* Direct Live App & GitHub Links when available */}
              {(project.liveUrl || project.githubUrl) && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex flex-wrap items-center gap-4"
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="contact"
                      data-cursor-label="Visit"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Live App</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#D0D5DD] hover:text-white border border-white/12 hover:border-white/30 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub Repo</span>
                    </a>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <span className="text-sm font-medium text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                  View Case Study
                </span>
                <span className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-[#F4F5F7] group-hover:border-[#3B82F6] group-hover:bg-[#3B82F6] transition-colors">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalSlideIndex, setModalSlideIndex] = useState(0);
  const [modalTab, setModalTab] = useState<'overview' | 'architecture'>('overview');

  const handleSelectProject = (project: ProjectItem, initialSlide = 0) => {
    setSelectedProject(project);
    setModalSlideIndex(initialSlide);
    setModalTab('overview');
  };

  useEffect(() => {
    if (!selectedProject) return;
    const slidesLength = selectedProject.gallery?.length ?? 1;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (slidesLength > 1 && e.key === 'ArrowRight') {
        setModalSlideIndex((prev) => (prev + 1) % slidesLength);
      } else if (slidesLength > 1 && e.key === 'ArrowLeft') {
        setModalSlideIndex((prev) => (prev - 1 + slidesLength) % slidesLength);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const modalSlides =
    selectedProject?.gallery && selectedProject.gallery.length > 0
      ? selectedProject.gallery
      : selectedProject
      ? [{ src: selectedProject.image, alt: selectedProject.imageAlt, caption: selectedProject.title }]
      : [];

  const activeModalSlide = modalSlides[modalSlideIndex] ?? modalSlides[0];

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12">
        {/* Section Heading */}
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs tabular-nums text-[#60A5FA]">02 · Featured Project</p>
          <h2
            id="projects-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F5F7]"
          >
            Flagship build in generative AI and interactive storytelling.
          </h2>
        </div>

        {/* Scroll-Triggered 3D Project Showcase */}
        <div className="space-y-10 sm:space-y-14">
          {PROJECTS.map((project, idx) => (
            <ScrollProjectCard
              key={project.id}
              project={project}
              reversed={idx % 2 === 1}
              onSelect={handleSelectProject}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Editorial Project Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && activeModalSlide && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040508]/92 p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/12 bg-[#0E1016] text-[#F4F5F7]"
            >
              {/* Modal Hero Media & Interactive Gallery Controls */}
              <div className="relative bg-[#07080B] border-b border-white/8">
                <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden flex items-center justify-center">
                  <ProjectImageFrame
                    src={activeModalSlide.src}
                    alt={activeModalSlide.alt}
                    title={selectedProject.title}
                    fit={modalSlides.length > 1 ? 'contain' : 'cover'}
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="absolute top-4 right-4 w-11 h-11 rounded-lg bg-[#07080B]/90 border border-white/15 flex items-center justify-center text-[#F4F5F7] hover:border-white/40 transition-colors z-10"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {modalSlides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setModalSlideIndex(
                            (prev) => (prev - 1 + modalSlides.length) % modalSlides.length
                          )
                        }
                        aria-label="Previous screenshot"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#07080B]/88 border border-white/15 flex items-center justify-center text-[#F4F5F7] hover:border-white/40 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setModalSlideIndex((prev) => (prev + 1) % modalSlides.length)
                        }
                        aria-label="Next screenshot"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#07080B]/88 border border-white/15 flex items-center justify-center text-[#F4F5F7] hover:border-white/40 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Gallery Caption & Thumbnail Switcher */}
                {modalSlides.length > 1 && (
                  <div className="px-6 py-3.5 bg-[#0A0C12] border-t border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="font-mono text-xs tabular-nums text-[#D0D5DD]">
                      {activeModalSlide.caption}
                    </p>
                    <div className="flex items-center gap-2">
                      {modalSlides.map((slide, idx) => (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setModalSlideIndex(idx)}
                          aria-label={`View screenshot ${idx + 1}: ${slide.caption}`}
                          aria-pressed={idx === modalSlideIndex}
                          className={`w-14 h-9 rounded-md overflow-hidden border transition-colors shrink-0 ${
                            idx === modalSlideIndex
                              ? 'border-[#3B82F6] opacity-100'
                              : 'border-white/12 opacity-55 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs text-[#98A2B3] font-mono tabular-nums">
                    <span className="text-[#60A5FA]">{selectedProject.index}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span className="font-sans">{selectedProject.category}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>{selectedProject.year}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span className="font-sans">{selectedProject.role}</span>
                  </p>
                  <h3
                    id="modal-project-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7]"
                  >
                    {selectedProject.title} — {selectedProject.subtitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#98A2B3]">
                    {selectedProject.stack.join(' · ')}
                  </p>
                </div>

                {/* Interactive modal section tabs */}
                <div className="flex items-center gap-1 p-1 rounded-lg bg-[#07080B] border border-white/8 w-fit">
                  <button
                    type="button"
                    onClick={() => setModalTab('overview')}
                    className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      modalTab === 'overview'
                        ? 'bg-[#3B82F6] text-white'
                        : 'text-[#98A2B3] hover:text-white'
                    }`}
                  >
                    Overview & Story
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalTab('architecture')}
                    className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      modalTab === 'architecture'
                        ? 'bg-[#3B82F6] text-white'
                        : 'text-[#98A2B3] hover:text-white'
                    }`}
                  >
                    How It Works & Stack
                  </button>
                </div>

                {modalTab === 'overview' ? (
                  <div className="space-y-6 pt-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <h4 className="font-display text-base font-semibold text-[#F4F5F7]">
                          The Idea
                        </h4>
                        <p className="text-sm leading-relaxed text-[#B4BCC9]">
                          {selectedProject.challenge}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-display text-base font-semibold text-[#F4F5F7]">
                          What I Built
                        </h4>
                        <p className="text-sm leading-relaxed text-[#B4BCC9]">
                          {selectedProject.solution}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-3 pt-2 border-t border-white/8">
                      {selectedProject.highlights.map((item, i) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#C2C9D6]"
                        >
                          <span className="font-mono text-xs tabular-nums text-[#60A5FA] mt-1 shrink-0">
                            0{i + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="space-y-5 pt-2">
                    <div className="rounded-xl border border-white/10 bg-[#0A0C12] p-5 flex items-start gap-3.5">
                      <ShieldCheck
                        className="w-5 h-5 text-[#60A5FA] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h4 className="font-display text-sm font-semibold text-[#F4F5F7]">
                          Engineering Architecture
                        </h4>
                        <p className="text-sm leading-relaxed text-[#B4BCC9]">
                          {selectedProject.architectureNote}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-display text-sm font-semibold text-[#F4F5F7]">
                        Core Capabilities
                      </h4>
                      <ul className="space-y-3">
                        {selectedProject.highlights.map((item, i) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#C2C9D6]"
                          >
                            <span className="font-mono text-xs tabular-nums text-[#60A5FA] mt-1 shrink-0">
                              0{i + 1}.
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Try Live App</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F4F5F7] border border-white/15 hover:border-white/35 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Code2 className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub Repo</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      const contact = document.querySelector('#contact');
                      if (contact) {
                        contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      selectedProject.liveUrl
                        ? 'text-[#D0D5DD] hover:text-white border border-white/12 hover:border-white/30'
                        : 'text-white bg-[#3B82F6] hover:bg-[#2563EB]'
                    }`}
                  >
                    Discuss This Project
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

