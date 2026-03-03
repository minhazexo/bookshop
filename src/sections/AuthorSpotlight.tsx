import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export function AuthorSpotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const cta = ctaRef.current;

    if (!section || !card || !headline || !body || !cta) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
        }
      });

      // ENTRANCE (0%–30%)
      scrollTl.fromTo(card, 
        { x: '-80vw', opacity: 0, scale: 0.98 }, 
        { x: 0, opacity: 1, scale: 1, ease: 'none' }, 
        0
      );

      scrollTl.fromTo(headline.children, 
        { x: '40vw', opacity: 0 }, 
        { x: 0, opacity: 1, stagger: 0.03, ease: 'none' }, 
        0.1
      );

      scrollTl.fromTo([body, cta], 
        { y: '10vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.16
      );

      // EXIT (70%–100%)
      scrollTl.fromTo(card, 
        { x: 0, opacity: 1 }, 
        { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
        0.7
      );

      scrollTl.fromTo([headline, body, cta], 
        { x: 0, opacity: 1 }, 
        { x: '18vw', opacity: 0, ease: 'power2.in' }, 
        0.72
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="section-pinned bg-[var(--paper)] paper-texture"
    >
      {/* Left Large Card */}
      <div 
        ref={cardRef}
        className="absolute left-[6vw] top-[12vh] w-[56vw] h-[76vh] rounded-[28px] card-shadow overflow-hidden group"
      >
        <img
          src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80"
          alt="Author writing"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        
        {/* Caption */}
        <div className="absolute bottom-6 left-6">
          <span className="text-label text-white/80">
            PORTRAIT — STUDIO
          </span>
        </div>
      </div>

      {/* Right Content */}
      <div className="absolute left-[66vw] top-[18vh] w-[28vw]">
        <span className="text-label text-muted-foreground block mb-4">
          AUTHOR SPOTLIGHT
        </span>
        
        <div ref={headlineRef} className="space-y-1">
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--ink)] dark:text-white">
            MEET
          </h2>
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--ink)] dark:text-white">
            THE
          </h2>
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--coral)]">
            AUTHOR
          </h2>
        </div>

        <p 
          ref={bodyRef}
          className="mt-8 text-muted-foreground leading-relaxed"
        >
          A conversation about craft, research, and the next book. 
          Discover the stories behind the stories from your favorite writers.
        </p>

        <Link 
          ref={ctaRef}
          to="/authors"
          className="inline-flex items-center gap-2 mt-8 btn-primary"
        >
          Read the interview
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
