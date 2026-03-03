import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const events = [
  { date: 'Sat, Aug 23', title: 'Story Structure Workshop', location: 'Main Hall' },
  { date: 'Thu, Aug 28', title: 'Author Q&A', location: 'Reading Room' },
  { date: 'Sat, Sep 06', title: 'Kids Story Hour', location: 'Kids Corner' },
];

export function Events() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const leftImage = leftImageRef.current;
    const rightPanel = rightPanelRef.current;
    const content = contentRef.current;
    if (!section || !leftImage || !rightPanel || !content) return;

    const items = content.querySelectorAll('.event-item');
    const rules = content.querySelectorAll('.event-rule');

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top top', end: '+=130%', pin: true, scrub: 0.5 }
      });
      scrollTl.fromTo(leftImage, { x: '-60vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0);
      scrollTl.fromTo(rightPanel, { x: '60vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0);
      scrollTl.fromTo(items, { x: '18vw', opacity: 0 }, { x: 0, opacity: 1, stagger: 0.04, ease: 'none' }, 0.14);
      scrollTl.fromTo(rules, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0.18);
      scrollTl.fromTo(content.querySelector('.event-cta'), { y: '10vh', opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.2);
      scrollTl.fromTo(items, { y: 0, opacity: 1 }, { y: '18vh', opacity: 0, ease: 'power2.in' }, 0.7);
      scrollTl.fromTo(leftImage, { x: 0, opacity: 1 }, { x: '-14vw', opacity: 0, ease: 'power2.in' }, 0.72);
      scrollTl.fromTo(rightPanel, { x: 0, opacity: 1 }, { x: '14vw', opacity: 0, ease: 'power2.in' }, 0.72);
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="events" className="section-pinned bg-[var(--paper)] paper-texture">
      <div ref={leftImageRef} className="absolute left-0 top-0 w-[50vw] h-full">
        <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80" alt="Book club" className="w-full h-full object-cover" />
      </div>
      <div ref={rightPanelRef} className="absolute left-[50vw] top-0 w-[50vw] h-full bg-[var(--paper)]" />
      <div ref={contentRef} className="absolute left-[56vw] top-[14vh] w-[38vw]">
        <span className="text-label text-muted-foreground block mb-4">UPCOMING</span>
        <h2 className="text-display text-[clamp(24px,3vw,40px)] text-[var(--ink)] dark:text-white">
          BOOK SIGNINGS & WORKSHOPS
        </h2>
        <div className="mt-8 space-y-0">
          {events.map((event) => (
            <div key={event.title} className="event-item py-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-label text-[var(--coral)]">{event.date}</span>
                  <h3 className="font-semibold text-lg mt-1">{event.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </div>
                </div>
                <Calendar className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="event-rule h-[1px] bg-border origin-left mt-4" />
            </div>
          ))}
        </div>
        <Link to="/events" className="event-cta inline-flex items-center gap-2 mt-8 text-[var(--coral)] font-medium hover:gap-4 transition-all group">
          View full calendar
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
