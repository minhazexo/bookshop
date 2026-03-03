import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getNewArrivals } from '@/data/books';

gsap.registerPlugin(ScrollTrigger);

const newArrivals = getNewArrivals().slice(0, 1);

export function NewArrivals() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const cta = ctaRef.current;
    const card = cardRef.current;
    const badge = badgeRef.current;

    if (!section || !headline || !body || !cta || !card || !badge) return;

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
      scrollTl.fromTo(headline, 
        { x: '-40vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0
      );

      scrollTl.fromTo([body, cta], 
        { y: '10vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.1
      );

      scrollTl.fromTo(card, 
        { x: '70vw', opacity: 0, scale: 0.98 }, 
        { x: 0, opacity: 1, scale: 1, ease: 'none' }, 
        0
      );

      scrollTl.fromTo(badge, 
        { scale: 0.8, opacity: 0 }, 
        { scale: 1, opacity: 1, ease: 'none' }, 
        0.18
      );

      // EXIT (70%–100%)
      scrollTl.fromTo(card, 
        { x: 0, y: 0, opacity: 1 }, 
        { x: '22vw', y: '-10vh', opacity: 0, ease: 'power2.in' }, 
        0.7
      );

      scrollTl.fromTo([headline, body, cta], 
        { x: 0, opacity: 1 }, 
        { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
        0.72
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const book = newArrivals[0] || {
    id: '7',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    cover: 'https://images.unsplash.com/photo-1614544048536-0d28caf77f41?w=800&q=80',
  };

  return (
    <section 
      ref={sectionRef}
      id="new-arrivals"
      className="section-pinned bg-[var(--paper)] paper-texture"
    >
      {/* Left Text Block */}
      <div className="absolute left-[6vw] top-[14vh] w-[34vw]">
        <span className="text-label text-muted-foreground block mb-4">
          NEW ARRIVALS
        </span>
        <h2 
          ref={headlineRef}
          className="text-display text-[clamp(34px,4.2vw,56px)] text-[var(--ink)] dark:text-white"
        >
          FRESH IN STORE
        </h2>
        <p 
          ref={bodyRef}
          className="mt-6 text-muted-foreground leading-relaxed"
        >
          New releases picked for design, story, and the perfect spine. 
          Be the first to discover tomorrow's classics.
        </p>
        <Link 
          ref={ctaRef}
          to="/new-arrivals"
          className="inline-flex items-center gap-2 mt-6 btn-primary"
        >
          Shop new arrivals
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Right Large Card */}
      <div 
        ref={cardRef}
        className="absolute left-[42vw] top-[14vh] w-[52vw] h-[72vh] rounded-[28px] card-shadow overflow-hidden group"
      >
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Content */}
        <div className="absolute bottom-8 left-8 right-8">
          <span 
            ref={badgeRef}
            className="inline-flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full mb-4"
          >
            <Sparkles className="w-4 h-4" />
            New Release
          </span>
          <h3 className="text-2xl font-bold text-white mb-2">{book.title}</h3>
          <p className="text-white/80">by {book.author}</p>
        </div>
      </div>
    </section>
  );
}
