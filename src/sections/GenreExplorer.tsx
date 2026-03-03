import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '@/data/books';

gsap.registerPlugin(ScrollTrigger);

const genres = categories.slice(0, 5);

export function GenreExplorer() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const genreListRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const panel = panelRef.current;
    const genreList = genreListRef.current;
    const cta = ctaRef.current;

    if (!section || !image || !panel || !genreList || !cta) return;

    const genreItems = genreList.children;
    const rules = genreList.querySelectorAll('.genre-rule');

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
      scrollTl.fromTo(image, 
        { x: '-60vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0
      );

      scrollTl.fromTo(panel, 
        { x: '60vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0
      );

      // Genre items stagger
      Array.from(genreItems).forEach((item, i) => {
        scrollTl.fromTo(item, 
          { x: '20vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.1 + i * 0.04
        );
      });

      // Rules draw-on
      scrollTl.fromTo(rules, 
        { scaleX: 0 }, 
        { scaleX: 1, ease: 'none' }, 
        0.12
      );

      scrollTl.fromTo(cta, 
        { y: '10vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.2
      );

      // EXIT (70%–100%)
      scrollTl.fromTo(genreList, 
        { x: 0, opacity: 1 }, 
        { x: '18vw', opacity: 0, ease: 'power2.in' }, 
        0.7
      );

      scrollTl.fromTo(image, 
        { x: 0, opacity: 1 }, 
        { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
        0.72
      );

      scrollTl.fromTo(panel, 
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
      {/* Left Image Panel */}
      <div 
        ref={imageRef}
        className="absolute left-0 top-0 w-[52vw] h-full"
      >
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80"
          alt="Library"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--paper)]/20" />
      </div>

      {/* Right Paper Panel */}
      <div 
        ref={panelRef}
        className="absolute left-[52vw] top-0 w-[48vw] h-full bg-[var(--paper)]"
      />

      {/* Genre List */}
      <div className="absolute left-[58vw] top-[18vh] w-[36vw]">
        <h2 className="text-label text-muted-foreground mb-8">
          BROWSE BY MOOD
        </h2>
        
        <div ref={genreListRef} className="space-y-0">
          {genres.map((genre) => (
            <Link
              key={genre.id}
              to={`/category/${genre.slug}`}
              className="block group py-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-display text-[clamp(24px,3vw,40px)] text-[var(--ink)] dark:text-white group-hover:text-[var(--coral)] transition-colors">
                  {genre.name.toUpperCase()}
                </span>
                <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all text-[var(--coral)]" />
              </div>
              <div className="genre-rule h-[1px] bg-border origin-left mt-4" />
            </Link>
          ))}
        </div>

        <Link 
          ref={ctaRef}
          to="/categories"
          className="inline-flex items-center gap-2 mt-8 text-[var(--coral)] font-medium hover:gap-4 transition-all group"
        >
          Explore all genres
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
