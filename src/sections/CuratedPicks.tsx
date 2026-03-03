import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { books } from '@/data/books';

gsap.registerPlugin(ScrollTrigger);

const curatedBooks = books.slice(0, 3);

export function CuratedPicks() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const cards = cardsRef.current;

    if (!section || !headline || !subheadline || !cta || !cards) return;

    const cardElements = cards.children;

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
        { y: '-12vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0
      );

      scrollTl.fromTo([subheadline, cta], 
        { y: '-6vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.1
      );

      // Cards stagger
      scrollTl.fromTo(cardElements[0], 
        { x: '-60vw', opacity: 0, rotate: -2 }, 
        { x: 0, opacity: 1, rotate: 0, ease: 'none' }, 
        0
      );

      scrollTl.fromTo(cardElements[1], 
        { y: '100vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.06
      );

      scrollTl.fromTo(cardElements[2], 
        { x: '60vw', opacity: 0, rotate: 2 }, 
        { x: 0, opacity: 1, rotate: 0, ease: 'none' }, 
        0.1
      );

      // SETTLE (30%–70%) - hold

      // EXIT (70%–100%)
      scrollTl.fromTo(cardElements[0], 
        { y: 0, opacity: 1 }, 
        { y: '40vh', opacity: 0, ease: 'power2.in' }, 
        0.7
      );

      scrollTl.fromTo(cardElements[1], 
        { y: 0, opacity: 1 }, 
        { y: '45vh', opacity: 0, ease: 'power2.in' }, 
        0.72
      );

      scrollTl.fromTo(cardElements[2], 
        { y: 0, opacity: 1 }, 
        { y: '50vh', opacity: 0, ease: 'power2.in' }, 
        0.74
      );

      scrollTl.fromTo(headline, 
        { y: 0, opacity: 1 }, 
        { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="section-pinned bg-[var(--paper)] paper-texture"
    >
      {/* Content */}
      <div className="absolute left-[6vw] top-[10vh]">
        <h2 
          ref={headlineRef}
          className="text-display text-[clamp(34px,4.2vw,56px)] text-[var(--ink)] dark:text-white"
        >
          THIS WEEK'S SHELF
        </h2>
        <p 
          ref={subheadlineRef}
          className="mt-4 text-muted-foreground max-w-[34vw]"
        >
          Five reads we're returning to—fiction, essays, and a quiet classic.
        </p>
        <Link 
          ref={ctaRef}
          to="/curated"
          className="inline-flex items-center gap-2 mt-4 text-[var(--coral)] font-medium hover:gap-4 transition-all group"
        >
          View the shelf
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Cards */}
      <div 
        ref={cardsRef}
        className="absolute left-[6vw] top-[40vh] w-[88vw] h-[50vh] flex gap-[2vw]"
      >
        {curatedBooks.map((book) => (
          <Link
            key={book.id}
            to={`/book/${book.id}`}
            className="flex-1 h-full bg-white dark:bg-card rounded-[28px] card-shadow overflow-hidden group hover:card-shadow-hover transition-shadow"
          >
            <div className="h-[70%] overflow-hidden">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="h-[30%] p-6 flex flex-col justify-center">
              <div className="w-8 h-[2px] bg-[var(--coral)] mb-3" />
              <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-[var(--coral)] transition-colors">
                {book.title}
              </h3>
              <p className="text-sm text-muted-foreground">{book.author}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
