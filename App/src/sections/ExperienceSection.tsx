import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  image: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    role: 'Senior iOS Engineer',
    company: 'Finova',
    period: '2021 – Present',
    location: 'San Francisco (Remote)',
    description:
      'Led SwiftUI migration, improved app startup by 40%, established design system used across 5 product teams. Mentored junior developers and conducted code reviews.',
    image: '/images/exp-finova.jpg',
  },
  {
    id: 2,
    role: 'Lead Mobile Developer',
    company: 'Wanderlust',
    period: '2018 – 2021',
    location: 'New York',
    description:
      'Shipped itinerary planner, integrated MapKit + Swift Charts, grew retention by 18%. Built and managed a team of 4 iOS developers.',
    image: '/images/exp-wanderlust.jpg',
  },
  {
    id: 3,
    role: 'iOS Developer',
    company: 'FitPulse',
    period: '2015 – 2018',
    location: 'Austin',
    description:
      'Built workout tracking from scratch, HealthKit integration, Watch connectivity. Implemented real-time heart rate monitoring and audio cues.',
    image: '/images/exp-fitpulse.jpg',
  },
];

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const intro = introRef.current;
    const cards = cardsRef.current;
    const timeline = timelineRef.current;

    if (!section || !intro || !cards || !timeline) return;

    const ctx = gsap.context(() => {
      // Intro section pinned animation
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: intro,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      const title = intro.querySelector('.intro-title');
      const subtitle = intro.querySelector('.intro-subtitle');
      const cardElements = cards.querySelectorAll('.exp-card');

      // Entrance
      introTl.fromTo(
        title,
        { y: '-40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      introTl.fromTo(
        subtitle,
        { y: '-10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      cardElements.forEach((card, index) => {
        const isLeft = index === 0;
        const isRight = index === 2;
        const isCenter = index === 1;

        introTl.fromTo(
          card,
          {
            x: isLeft ? '-60vw' : isRight ? '60vw' : 0,
            y: isCenter ? '60vh' : 0,
            rotateZ: isLeft ? -10 : isRight ? 10 : 0,
            scale: isCenter ? 0.85 : 1,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            rotateZ: isLeft ? -2 : isRight ? 2 : 0,
            scale: 1,
            opacity: 1,
            ease: 'none',
          },
          0.05 + index * 0.05
        );
      });

      // Exit
      introTl.fromTo(
        title,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      introTl.fromTo(
        subtitle,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      cardElements.forEach((card, index) => {
        const isLeft = index === 0;
        const isRight = index === 2;

        introTl.fromTo(
          card,
          { x: 0, opacity: 1 },
          { x: isLeft ? '-20vw' : isRight ? '20vw' : 0, opacity: 0, ease: 'power2.in' },
          0.7
        );
      });

      // Timeline items animation
      const timelineItems = timeline.querySelectorAll('.timeline-item');
      timelineItems.forEach((item) => {
        gsap.fromTo(
          item,
          { x: '-8vw', opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 75%',
              end: 'top 55%',
              scrub: 0.4,
            },
          }
        );

        const divider = item.querySelector('.divider');
        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 70%',
                end: 'top 50%',
                scrub: 0.4,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="relative bg-[#F4F6F8]">
      {/* Intro Section */}
      <div ref={introRef} className="relative w-full h-screen overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2
            className="intro-title text-[44px] sm:text-[56px] lg:text-[72px] font-semibold text-[#0B0D10] text-center mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Experience
          </h2>
          <p className="intro-subtitle text-lg text-[#6B7280] text-center max-w-md px-6">
            Teams, products, and milestones.
          </p>

          {/* Experience Cards */}
          <div
            ref={cardsRef}
            className="absolute bottom-[10vh] left-0 right-0 flex justify-center items-end gap-4 lg:gap-8 px-4"
          >
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`exp-card relative rounded-[28px] overflow-hidden card-shadow transition-transform duration-300 hover:scale-105 ${
                  index === 1
                    ? 'w-[28vw] h-[38vh] lg:w-[22vw] lg:h-[34vh]'
                    : 'w-[24vw] h-[32vh] lg:w-[22vw] lg:h-[34vh] hidden sm:block'
                }`}
                style={{
                  transform: `rotate(${index === 0 ? -2 : index === 2 ? 2 : 0}deg)`,
                }}
              >
                <img
                  src={exp.image}
                  alt={exp.company}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white/80 text-xs mono uppercase tracking-wider mb-1">
                    {exp.role}
                  </p>
                  <p className="text-white text-sm font-semibold">
                    {exp.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div ref={timelineRef} className="relative py-20 lg:py-32 px-6 lg:px-[8vw]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <h3
              className="text-[32px] lg:text-[44px] font-semibold text-[#0B0D10] mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Career Timeline
            </h3>
          </div>

          <div className="space-y-0">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="timeline-item">
                <div className="py-8 lg:py-12">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-12">
                    {/* Left: Role & Company */}
                    <div className="lg:w-1/2">
                      <h4
                        className="text-[22px] lg:text-[28px] font-semibold text-[#0B0D10] mb-1"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        {exp.role}
                      </h4>
                      <p className="text-[#3F8CFF] font-medium text-lg">
                        {exp.company}
                      </p>
                    </div>

                    {/* Right: Period & Location */}
                    <div className="lg:w-1/2 lg:text-right">
                      <p className="text-[#0B0D10] font-medium mono text-sm mb-1">
                        {exp.period}
                      </p>
                      <p className="text-[#6B7280] text-sm">{exp.location}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-[#6B7280] leading-relaxed max-w-3xl">
                    {exp.description}
                  </p>
                </div>

                {/* Divider */}
                {index < experiences.length - 1 && (
                  <div
                    className="divider h-px bg-[#0B0D10]/10 origin-left"
                    style={{ transform: 'scaleX(1)' }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
