import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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
      scrollTl.fromTo(content.children, { y: '16vh', opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, ease: 'none' }, 0.1);
      scrollTl.fromTo(content, { y: 0, opacity: 1 }, { y: '-10vh', opacity: 0, ease: 'power2.in' }, 0.7);
      scrollTl.fromTo(rightImage, { y: 0, opacity: 1 }, { y: '10vh', opacity: 0, ease: 'power2.in' }, 0.72);
    }, section);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section ref={sectionRef} className="section-pinned bg-[var(--paper)] paper-texture">
      <div ref={leftPanelRef} className="absolute left-0 top-0 w-[55vw] h-full bg-[var(--paper)]" />
      <div ref={rightImageRef} className="absolute left-[55vw] top-0 w-[45vw] h-full">
        <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80" alt="Book stack" className="w-full h-full object-cover" />
      </div>
      <div ref={contentRef} className="absolute left-[6vw] top-[18vh] w-[44vw]">
        <span className="text-label text-muted-foreground block mb-4">NEWSLETTER</span>
        <div className="space-y-1">
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--ink)] dark:text-white">GET THE</h2>
          <h2 className="text-display text-[clamp(28px,3.5vw,48px)] text-[var(--coral)]">READING LIST</h2>
        </div>
        <p className="mt-8 text-muted-foreground leading-relaxed">
          Weekly picks, author notes, and event invites—no spam, ever.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 flex gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-5 py-4 bg-white dark:bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30"
            required
          />
          <button type="submit" className="btn-primary px-6" disabled={subscribed}>
            {subscribed ? <Check className="w-5 h-5" /> : <Send className="w-5 h-5" />}
          </button>
        </form>
        <p className="text-label text-muted-foreground mt-4">Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
