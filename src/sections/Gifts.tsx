import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Gift, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export function Gifts() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const leftImage = leftImageRef.current;
    const rightPanel = rightPanelRef.current;
    const content = contentRef.current;
    if (!section || !leftImage || !rightPanel || !content) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top top', end: '+=130%', pin: true, scrub: 0.5 }
      });
      scrollTl.fromTo(leftImage, { x: '-60vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0);
      scrollTl.fromTo(rightPanel, { x: '60vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0);
      scrollTl.fromTo(content.children, { y: '16vh', opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, ease: 'none' }, 0.1);
      scrollTl.fromTo(content, { x: 0, opacity: 1 }, { x: '14vw', opacity: 0, ease: 'power2.in' }, 0.7);
      scrollTl.fromTo(leftImage, { x: 0, opacity: 1 }, { x: '-14vw', opacity: 0, ease: 'power2.in' }, 0.72);
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned bg-[var(--paper)] paper-texture">
      <div ref={leftImageRef} className="absolute left-0 top-0 w-[50vw] h-full">
        <img src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800&q=80" alt="Gift books" className="w-full h-full object-cover" />
      </div>
      <div ref={rightPanelRef} className="absolute left-[50vw] top-0 w-[50vw] h-full bg-[var(--paper)]" />
      <div ref={contentRef} className="absolute left-[56vw] top-[18vh] w-[40vw]">
        <span className="text-label text-muted-foreground block mb-4">GIFTING</span>
        <div className="space-y-1">
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--ink)] dark:text-white">GIVE</h2>
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--ink)] dark:text-white">A</h2>
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--coral)]">STORY</h2>
        </div>
        <p className="mt-8 text-muted-foreground leading-relaxed">
          Gift cards, wrapping, and bundles for every kind of reader. Make your gift memorable.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link to="/gifts" className="btn-primary">
            <Gift className="w-4 h-4 mr-2" />
            Shop gifts
          </Link>
          <Link to="/bundles" className="btn-outline">
            <Package className="w-4 h-4 mr-2" />
            Build a bundle
          </Link>
        </div>
      </div>
    </section>
  );
}
