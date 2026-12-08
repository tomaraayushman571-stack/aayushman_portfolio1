import { useCallback, useEffect, useState } from 'react';
import ThreeScrollCanvas from './components/ThreeScrollCanvas';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  // Dynamically sync canonical URL and og:url for client-side SEO accuracy
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  return (
    <div className="relative min-h-screen bg-[#07080B] text-[#F4F5F7]">
      {/* Kinetic Dark Architectural Loading Screen */}
      {!introFinished && (
        <Preloader sceneReady={sceneReady} onComplete={handlePreloaderComplete} />
      )}

      {/* Spring-Damped Interactive Custom Cursor (Fine-Pointer Desktop) */}
      <CustomCursor />

      {/* Persistent Scroll-Choreographed 3D WebGL Sculpture Stage */}
      <ThreeScrollCanvas onReady={handleSceneReady} />

      {/* Strict 3-Zone Top Navigation */}
      <Header />

      {/* Semantic Foreground Editorial Experience */}
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
