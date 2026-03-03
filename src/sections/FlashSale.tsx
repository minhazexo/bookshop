import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { flashSale, getOnSale } from '@/data/books';
import { BookCard } from '@/components/BookCard';
import { CountdownTimer } from '@/components/CountdownTimer';

gsap.registerPlugin(ScrollTrigger);

const saleBooks = getOnSale().slice(0, 4);

export function FlashSale() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const timer = timerRef.current;
    const grid = gridRef.current;

    if (!section || !header || !timer || !grid) return;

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
      scrollTl.fromTo(header, 
        { y: '-10vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0
      );

      scrollTl.fromTo(timer, 
        { scale: 0.8, opacity: 0 }, 
        { scale: 1, opacity: 1, ease: 'none' }, 
        0.1
      );

      Array.from(cards).forEach((card, i) => {
        scrollTl.fromTo(card, 
          { x: `${(i - 1.5) * 30}vw`, opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.08 + i * 0.04
        );
      });

      // EXIT (70%–100%)
      Array.from(cards).forEach((card, i) => {
        scrollTl.fromTo(card, 
          { y: 0, opacity: 1 }, 
          { y: '30vh', opacity: 0, ease: 'power2.in' }, 
          0.7 + i * 0.02
        );
      });

      scrollTl.fromTo([header, timer], 
        { opacity: 1 }, 
        { opacity: 0, ease: 'power2.in' }, 
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="flash-sale"
      className="section-pinned bg-gradient-to-br from-[var(--coral)] to-[#b83232]"
    >
      {/* Header */}
      <div 
        ref={headerRef}
        className="absolute left-[6vw] top-[10vh]"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-label text-white/80">LIMITED TIME</span>
        </div>
        <h2 className="text-display text-[clamp(34px,4.2vw,56px)] text-white">
          FLASH SALE
        </h2>
        <p className="mt-4 text-white/80 max-w-[36vw]">
          Up to 50% off on selected titles. Hurry, these deals won't last long!
        </p>
      </div>

      {/* Countdown Timer */}
      <div 
        ref={timerRef}
        className="absolute right-[6vw] top-[10vh] text-right"
      >
        <p className="text-label text-white/80 mb-3">ENDS IN</p>
        <CountdownTimer endTime={flashSale.endTime} />
      </div>

      {/* Grid */}
      <div 
        ref={gridRef}
        className="absolute left-[6vw] top-[40vh] w-[88vw] grid grid-cols-4 gap-[2vw]"
      >
        {saleBooks.map((book) => (
          <div key={book.id} className="bg-white dark:bg-card rounded-[28px] p-4">
            <BookCard book={book} showQuickActions={false} />
          </div>
        ))}
      </div>

      {/* CTA */}
      <Link 
        to="/flash-sale"
        className="absolute left-1/2 bottom-[8vh] -translate-x-1/2 inline-flex items-center gap-2 px-8 py-4 bg-white text-[var(--coral)] font-semibold rounded-2xl hover:bg-white/90 transition-colors group"
      >
        View All Deals
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </section>
  );
}
