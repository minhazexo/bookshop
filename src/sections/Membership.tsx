import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Gift, Star, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const perks = [
  { icon: Star, title: 'Earn Points', description: 'Get points on every purchase' },
  { icon: Gift, title: 'Birthday Treat', description: 'Special gift on your birthday' },
  { icon: Truck, title: 'Free Shipping', description: 'On all orders over Rs. 1,000' },
];

export function Membership() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const leftPanel = leftPanelRef.current;
    const rightImage = rightImageRef.current;
    const content = contentRef.current;
    if (!section || !leftPanel || !rightImage || !content) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top top', end: '+=130%', pin: true, scrub: 0.5 }
      });
      scrollTl.fromTo(leftPanel, { x: '-60vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0);
      scrollTl.fromTo(rightImage, { x: '60vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0);
      scrollTl.fromTo(content.children, { y: '18vh', opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, ease: 'none' }, 0.1);
      scrollTl.fromTo([leftPanel, content], { x: 0, opacity: 1 }, { x: '-14vw', opacity: 0, ease: 'power2.in' }, 0.7);
      scrollTl.fromTo(rightImage, { x: 0, opacity: 1 }, { x: '14vw', opacity: 0, ease: 'power2.in' }, 0.72);
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned bg-[var(--paper)] paper-texture">
      <div ref={leftPanelRef} className="absolute left-0 top-0 w-[55vw] h-full bg-[var(--paper)]" />
      <div ref={rightImageRef} className="absolute left-[55vw] top-0 w-[45vw] h-full">
        <img src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800&q=80" alt="Reading" className="w-full h-full object-cover" />
      </div>
      <div ref={contentRef} className="absolute left-[6vw] top-[18vh] w-[42vw]">
        <span className="text-label text-muted-foreground block mb-4">MEMBERSHIP</span>
        <div className="space-y-1">
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--ink)] dark:text-white">JOIN</h2>
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--ink)] dark:text-white">THE</h2>
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--coral)]">CLUB</h2>
        </div>
        <p className="mt-8 text-muted-foreground leading-relaxed">
          Earn points on every purchase, get early access to events, and a birthday treat.
        </p>
        <div className="mt-8 space-y-4">
          {perks.map((perk) => (
            <div key={perk.title} className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[var(--coral)]/10 rounded-xl flex items-center justify-center">
                <perk.icon className="w-5 h-5 text-[var(--coral)]" />
              </div>
              <div>
                <p className="font-medium">{perk.title}</p>
                <p className="text-sm text-muted-foreground">{perk.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link to="/membership" className="btn-primary">
            Become a member
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
          <Link to="/perks" className="btn-outline">See membership perks</Link>
        </div>
      </div>
    </section>
  );
}
