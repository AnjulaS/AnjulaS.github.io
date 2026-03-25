import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const card = cardRef.current;

    if (!section || !headline || !subheadline || !cta || !card) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ delay: 0.3 });

      // Headline animation
      const headlineWords = headline.querySelectorAll('.word');
      loadTl.fromTo(
        headlineWords,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power2.out' }
      );

      // Subheadline animation
      loadTl.fromTo(
        subheadline,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      );

      // CTA animation
      loadTl.fromTo(
        cta,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      );

      // Card animation
      loadTl.fromTo(
        card,
        { x: '18vw', rotateZ: 6, scale: 0.92, opacity: 0 },
        { x: 0, rotateZ: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out' },
        '-=0.7'
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([headlineWords, subheadline, cta], { opacity: 1, x: 0, y: 0 });
            gsap.set(card, { opacity: 1, x: 0, rotateZ: 0, scale: 1 });
          },
        },
      });

      // Phase 3: EXIT (70%–100%)
      scrollTl.fromTo(
        headline,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        card,
        { x: 0, rotateZ: 0, scale: 1, opacity: 1 },
        { x: '18vw', rotateZ: 8, scale: 0.96, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadline, cta],
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#F4F6F8] overflow-hidden"
    >
      <div className="relative w-full h-full flex items-center">
        {/* Left Content */}
        <div className="w-full lg:w-1/2 px-6 lg:px-[8vw] pt-20">
          {/* Headline */}
          <div ref={headlineRef} className="mb-8">
            <h1
              className="text-[44px] sm:text-[56px] lg:text-[72px] xl:text-[84px] font-semibold leading-[0.95] tracking-[-0.02em] text-[#0B0D10]"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="word inline-block">Crafting</span>
              <br />
              <span className="word inline-block">iOS</span>{' '}
              <span className="word inline-block">Experiences</span>
            </h1>
          </div>

          {/* Subheadline */}
          <div ref={subheadlineRef} className="mb-10">
            <p className="text-lg lg:text-xl text-[#6B7280] font-medium">
              SwiftUI · UIKit · Design Systems · Performance
            </p>
          </div>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
            <button
              onClick={scrollToProjects}
              className="group flex items-center gap-2 px-8 py-4 bg-[#3F8CFF] text-white rounded-full font-semibold text-sm hover:bg-[#2A7AEE] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#3F8CFF]/25"
            >
              View Work
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </button>
            <button className="flex items-center gap-2 px-6 py-4 text-[#0B0D10] font-medium text-sm hover:text-[#3F8CFF] transition-colors">
              <Download size={18} />
              Download Résumé
            </button>
          </div>
        </div>

        {/* Right Content - Hero Card */}
        <div className="hidden lg:flex w-1/2 items-center justify-center pr-[7vw]">
          <div
            ref={cardRef}
            className="relative w-[34vw] h-[68vh] bg-white rounded-[32px] card-shadow overflow-hidden float-animation"
          >
            <img
              src="/images/hero-device.jpg"
              alt="iOS App Interface"
              className="w-full h-full object-cover"
            />
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#3F8CFF]/10 rounded-full blur-2xl" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#3F8CFF]/10 rounded-full blur-xl" />
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3F8CFF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-[#3F8CFF]/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
};

export default HeroSection;
