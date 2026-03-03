import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const image = imageRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const label = labelRef.current;
    const scrollHint = scrollHintRef.current;

    if (!section || !card || !image || !headline || !subheadline || !cta || !label || !scrollHint) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      loadTl
        .fromTo(card, 
          { x: '60vw', opacity: 0, scale: 0.98 }, 
          { x: 0, opacity: 1, scale: 1, duration: 0.9 }
        )
        .fromTo(image, 
          { x: '10vw', opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.7 }, 
          '-=0.6'
        )
        .fromTo(headline.children, 
          { y: 24, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.06 }, 
          '-=0.4'
        )
        .fromTo([subheadline, cta, label], 
          { y: 14, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, 
          '-=0.3'
        )
        .fromTo(scrollHint, 
          { opacity: 0 }, 
          { opacity: 1, duration: 0.4 }, 
          '-=0.2'
        );

      // Scroll-driven animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([card, image, headline, subheadline, cta, label], { 
              opacity: 1, 
              x: 0, 
              y: 0, 
              scale: 1 
            });
          }
        }
      });

      // Phase 1: ENTRANCE (0%–30%) - just fade out scroll hint
      scrollTl.fromTo(scrollHint, 
        { opacity: 1 }, 
        { opacity: 0, ease: 'power2.out' }, 
        0
      );

      // Phase 3: EXIT (70%–100%)
      scrollTl.fromTo(headline, 
        { x: 0, opacity: 1 }, 
        { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
        0.7
      );

      scrollTl.fromTo([subheadline, cta], 
        { y: 0, opacity: 1 }, 
        { y: '6vh', opacity: 0, ease: 'power2.in' }, 
        0.75
      );

      scrollTl.fromTo(card, 
        { x: 0, y: 0, scale: 1, opacity: 1 }, 
        { x: '18vw', y: '10vh', scale: 0.96, opacity: 0, ease: 'power2.in' }, 
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="section-pinned bg-[var(--paper)] paper-texture flex items-center justify-center"
    >
      {/* Vignette Overlay */}
      <div className="absolute inset-0 vignette pointer-events-none" />

      {/* Hero Card */}
      <div 
        ref={cardRef}
        className="absolute left-[6vw] top-[18vh] w-[62vw] h-[64vh] bg-white dark:bg-card rounded-[28px] card-shadow overflow-hidden"
      >
        <img
          ref={imageRef}
          src="https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=1200&q=80"
          alt="Person reading"
          className="absolute right-0 top-0 w-[45%] h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="absolute left-[8vw] top-[22vh] z-10">
        {/* Micro Label */}
        <span 
          ref={labelRef}
          className="text-label text-muted-foreground block mb-6"
        >
          BOOKHAVEN — ONLINE BOOKSTORE
        </span>

        {/* Headline */}
        <div ref={headlineRef} className="space-y-1">
          <h1 className="text-display text-[clamp(44px,6vw,84px)] text-[var(--ink)] dark:text-white">
            STORIES
          </h1>
          <h1 className="text-display text-[clamp(44px,6vw,84px)] text-[var(--ink)] dark:text-white">
            THAT STAY
          </h1>
          <h1 className="text-display text-[clamp(44px,6vw,84px)] text-[var(--coral)]">
            WITH YOU
          </h1>
        </div>

        {/* Subheadline */}
        <p 
          ref={subheadlineRef}
          className="mt-8 text-lg text-muted-foreground max-w-[30vw] leading-relaxed"
        >
          A curated bookstore for readers who love the feel of a page. 
          Discover bestsellers, hidden gems, and timeless classics.
        </p>

        {/* CTA */}
        <div ref={ctaRef} className="mt-8">
          <Link 
            to="/browse"
            className="inline-flex items-center gap-2 text-lg font-medium text-[var(--coral)] hover:gap-4 transition-all group"
          >
            Explore the collection
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <div className="mt-2 w-[120px] h-[2px] bg-[var(--coral)]" />
        </div>
      </div>

      {/* Scroll Hint */}
      <div 
        ref={scrollHintRef}
        className="absolute left-1/2 bottom-[5vh] -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-label">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}
