import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Languages & Frameworks',
    skills: [
      'Swift',
      'SwiftUI',
      'UIKit',
      'Combine',
      'Core Data',
      'Core Animation',
      'GraphQL',
      'REST',
    ],
  },
  {
    title: 'Tools & Services',
    skills: [
      'Xcode',
      'Git',
      'Fastlane',
      'Firebase',
      'TestFlight',
      'CI/CD',
      'GitHub Actions',
      'CocoaPods',
      'SPM',
    ],
  },
  {
    title: 'Design & Collaboration',
    skills: [
      'Figma',
      'Sketch',
      'Design Systems',
      'Accessibility',
      'WCAG',
      'Code Reviews',
      'Mentorship',
      'Agile',
    ],
  },
];

const skillCards = [
  { name: 'SwiftUI', image: '/images/skill-swiftui.jpg' },
  { name: 'UIKit', image: '/images/skill-uikit.jpg' },
  { name: 'Architecture', image: '/images/skill-architecture.jpg' },
];

const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const intro = introRef.current;
    const cards = cardsRef.current;
    const skillsContainer = skillsRef.current;

    if (!section || !intro || !cards || !skillsContainer) return;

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
      const cardElements = cards.querySelectorAll('.skill-card');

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

      // Skills categories animation
      const categories = skillsContainer.querySelectorAll('.skill-category');
      categories.forEach((category) => {
        gsap.fromTo(
          category,
          { y: '8vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: category,
              start: 'top 80%',
              end: 'top 60%',
              scrub: 0.4,
            },
          }
        );

        const skillItems = category.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
          gsap.fromTo(
            item,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              delay: index * 0.04,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: category,
                start: 'top 75%',
                end: 'top 55%',
                scrub: 0.4,
              },
            }
          );
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="relative bg-[#F4F6F8]">
      {/* Intro Section */}
      <div ref={introRef} className="relative w-full h-screen overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2
            className="intro-title text-[44px] sm:text-[56px] lg:text-[72px] font-semibold text-[#0B0D10] text-center mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Skills
          </h2>
          <p className="intro-subtitle text-lg text-[#6B7280] text-center max-w-md px-6">
            Tools, languages, and design principles.
          </p>

          {/* Skill Cards */}
          <div
            ref={cardsRef}
            className="absolute bottom-[10vh] left-0 right-0 flex justify-center items-end gap-4 lg:gap-8 px-4"
          >
            {skillCards.map((skill, index) => (
              <div
                key={skill.name}
                className={`skill-card relative rounded-[28px] overflow-hidden card-shadow transition-transform duration-300 hover:scale-105 ${
                  index === 1
                    ? 'w-[28vw] h-[38vh] lg:w-[22vw] lg:h-[34vh]'
                    : 'w-[24vw] h-[32vh] lg:w-[22vw] lg:h-[34vh] hidden sm:block'
                }`}
                style={{
                  transform: `rotate(${index === 0 ? -2 : index === 2 ? 2 : 0}deg)`,
                }}
              >
                <img
                  src={skill.image}
                  alt={skill.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-semibold">
                    {skill.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Detail */}
      <div ref={skillsRef} className="relative py-20 lg:py-32 px-6 lg:px-[8vw]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <h3
              className="text-[32px] lg:text-[44px] font-semibold text-[#0B0D10] mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Capabilities
            </h3>
          </div>

          <div className="space-y-8">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="skill-category p-6 lg:p-8 bg-white rounded-[24px] border border-[#0B0D10]/8"
              >
                <h4
                  className="text-[20px] lg:text-[24px] font-semibold text-[#0B0D10] mb-6"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="skill-item px-4 py-2 bg-[#F4F6F8] rounded-full text-sm font-medium text-[#0B0D10] hover:bg-[#3F8CFF] hover:text-white transition-colors duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
