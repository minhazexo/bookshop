import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    id: 1,
    bookTitle: 'The Midnight Library',
    reviewer: 'Sarah M.',
    rating: 5,
    comment: 'A slow burn that pays off beautifully. This book changed my perspective on life.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    id: 2,
    bookTitle: 'Atomic Habits',
    reviewer: 'James K.',
    rating: 5,
    comment: 'The kind of book you lend to a friend. Practical advice that actually works.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    id: 3,
    bookTitle: 'Project Hail Mary',
    reviewer: 'Emily R.',
    rating: 5,
    comment: 'Perfect weekend read. Could not put it down! Andy Weir does it again.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
  {
    id: 4,
    bookTitle: 'Educated',
    reviewer: 'Michael T.',
    rating: 4,
    comment: 'A powerful memoir that stays with you long after you finish. Highly recommend.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
  },
  {
    id: 5,
    bookTitle: 'The Psychology of Money',
    reviewer: 'Lisa Chen',
    rating: 5,
    comment: 'Changed how I think about finance. Every chapter is a revelation.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
  },
  {
    id: 6,
    bookTitle: 'Where the Crawdads Sing',
    reviewer: 'David P.',
    rating: 5,
    comment: 'Beautiful prose, captivating story. Best book I have read this year.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  },
];

export function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const grid = gridRef.current;
    if (!section || !header || !grid) return;

    const cards = grid.children;
    const ctx = gsap.context(() => {
      gsap.fromTo(header, 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6,
          scrollTrigger: { trigger: header, start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );
      gsap.fromTo(cards, 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1,
          scrollTrigger: { trigger: grid, start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-flowing bg-[var(--paper)] paper-texture py-20">
      <div className="container mx-auto px-[6vw]">
        <div ref={headerRef} className="mb-12">
          <span className="text-label text-muted-foreground block mb-4">TESTIMONIALS</span>
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--ink)] dark:text-white">
            REAL READERS, REAL THOUGHTS
          </h2>
          <p className="mt-4 text-muted-foreground max-w-[46vw]">
            Short, honest reviews—no spoilers, just impressions from our community.
          </p>
        </div>
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white dark:bg-card rounded-[28px] p-6 card-shadow hover:card-shadow-hover transition-shadow">
              <Quote className="w-8 h-8 text-[var(--coral)]/30 mb-4" />
              <p className="text-foreground leading-relaxed mb-6">"{review.comment}"</p>
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <img src={review.avatar} alt={review.reviewer} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-medium text-sm">{review.reviewer}</p>
                  <p className="text-xs text-muted-foreground">on {review.bookTitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
