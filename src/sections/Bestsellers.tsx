import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getBestsellers } from '@/data/books';
import { BookCard } from '@/components/BookCard';

gsap.registerPlugin(ScrollTrigger);

const bestsellers = getBestsellers().slice(0, 4);

export function Bestsellers() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const grid = gridRef.current;

    if (!section || !headline || !subheadline || !cta || !grid) return;

    const cards = grid.children;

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
        { y: '-10vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0
      );

      scrollTl.fromTo([subheadline, cta], 
        { y: '-6vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.1
      );

      // Cards stagger
      Array.from(cards).forEach((card, i) => {
        scrollTl.fromTo(card, 
          { y: '80vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.08 + i * 0.05
        );
      });

      // EXIT (70%–100%)
      Array.from(cards).forEach((card, i) => {
        scrollTl.fromTo(card, 
          { y: 0, opacity: 1 }, 
          { y: '40vh', opacity: 0, ease: 'power2.in' }, 
          0.7 + i * 0.02
        );
      });

      scrollTl.fromTo(headline, 
        { y: 0, opacity: 1 }, 
        { y: '-8vh', opacity: 0, ease: 'power2.in' }, 
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="bestsellers"
      className="section-pinned bg-[var(--paper)] paper-texture"
    >
      {/* Header */}
      <div className="absolute left-[6vw] top-[10vh]">
        <span className="text-label text-muted-foreground block mb-4">
          MOST LOVED
        </span>
        <h2 
          ref={headlineRef}
          className="text-display text-[clamp(34px,4.2vw,56px)] text-[var(--ink)] dark:text-white"
        >
          WHAT READERS LOVE
        </h2>
        <p 
          ref={subheadlineRef}
          className="mt-4 text-muted-foreground max-w-[36vw]"
        >
          The books everyone's talking about—delivered in 1–3 days.
        </p>
        <Link 
          ref={ctaRef}
          to="/bestsellers"
          className="inline-flex items-center gap-2 mt-4 text-[var(--coral)] font-medium hover:gap-4 transition-all group"
        >
          See all bestsellers
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Grid */}
      <div 
        ref={gridRef}
        className="absolute left-[6vw] top-[40vh] w-[88vw] grid grid-cols-4 gap-[2vw]"
      >
        {bestsellers.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
