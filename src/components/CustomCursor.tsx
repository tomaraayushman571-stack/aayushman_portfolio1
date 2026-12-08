import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'pointer' | 'view' | 'contact' | 'copy';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const resolveCursorTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setVariant('default');
        setLabel('');
        return;
      }

      const explicit = target.closest('[data-cursor]');
      if (explicit) {
        const mode = explicit.getAttribute('data-cursor') as CursorVariant | null;
        const text = explicit.getAttribute('data-cursor-label') || '';
        setVariant(mode || 'pointer');
        setLabel(text);
        return;
      }

      const interactive = target.closest('a, button, input, textarea, [role="button"]');
      if (interactive) {
        setVariant('pointer');
        setLabel('');
        return;
      }

      setVariant('default');
      setLabel('');
    };

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      resolveCursorTarget(e.target);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded = variant === 'view' || variant === 'contact' || variant === 'copy';
  const ringSize = isExpanded ? 74 : variant === 'pointer' ? 44 : 30;
  const scaleFactor = pressed ? 0.86 : 1;

  const ringBorderColor =
    variant === 'contact' || variant === 'copy'
      ? 'rgba(59, 130, 246, 0.95)'
      : variant === 'view'
      ? 'rgba(214, 195, 163, 0.9)'
      : variant === 'pointer'
      ? 'rgba(59, 130, 246, 0.8)'
      : 'rgba(244, 245, 247, 0.42)';

  const ringBg =
    variant === 'contact' || variant === 'copy'
      ? 'rgba(59, 130, 246, 0.18)'
      : variant === 'view'
      ? 'rgba(14, 16, 22, 0.88)'
      : variant === 'pointer'
      ? 'rgba(59, 130, 246, 0.1)'
      : 'transparent';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[70] pointer-events-none"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 180ms ease' }}
    >
      {/* Trailing spring-damped interactive ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full will-change-transform"
        style={{
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          border: `1.5px solid ${ringBorderColor}`,
          backgroundColor: ringBg,
          transition:
            'width 180ms cubic-bezier(0.16, 1, 0.3, 1), height 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease, background-color 180ms ease',
        }}
      >
        <span
          className="text-[11px] font-medium tracking-wide text-[#F4F5F7] select-none"
          style={{
            opacity: isExpanded && label ? 1 : 0,
            transform: `scale(${scaleFactor})`,
            transition: 'opacity 150ms ease, transform 150ms ease',
          }}
        >
          {label}
        </span>
      </div>

      {/* Precision center reticle dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 rounded-full will-change-transform"
        style={{
          width: isExpanded ? '0px' : '6px',
          height: isExpanded ? '0px' : '6px',
          backgroundColor: variant === 'pointer' ? '#60A5FA' : '#F4F5F7',
          transition: 'width 140ms ease, height 140ms ease, background-color 140ms ease',
        }}
      />
    </div>
  );
}
