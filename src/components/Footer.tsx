import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/8 bg-[#07080B]/92 py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-base font-semibold text-[#F4F5F7]">{PROFILE.name}</p>
          <p className="text-xs text-[#98A2B3]">
            © {year} {PROFILE.name} · Vedam School of Technology & ADYPU
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-6 text-xs text-[#98A2B3]">
          <a href="#about" className="hover:text-white transition-colors whitespace-nowrap">
            About
          </a>
          <a href="#projects" className="hover:text-white transition-colors whitespace-nowrap">
            Projects
          </a>
          <a href="#skills" className="hover:text-white transition-colors whitespace-nowrap">
            Skills
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Instagram
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
}
