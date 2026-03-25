import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ImageSlider from '../components/ImageSlider';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  images: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Finova',
    subtitle: 'Mobile Banking',
    description: 'A secure, accessible banking experience with widgets and Live Activities. Built with SwiftUI and Core Data for seamless offline functionality.',
    tags: ['SwiftUI', 'Core Data', 'Security', 'Widgets'],
    images: [
      '/images/project-finova-1.jpg',
      '/images/project-finova-2.jpg',
      '/images/project-finova-3.jpg',
    ],
  },
  {
    id: 2,
    title: 'Wanderlust',
    subtitle: 'Travel Planner',
    description: 'Itinerary builder with offline maps and collaborative planning. Features real-time sync and beautiful trip visualization.',
    tags: ['UIKit', 'MapKit', 'Swift Charts', 'CloudKit'],
    images: [
      '/images/project-wanderlust-1.jpg',
      '/images/project-wanderlust-2.jpg',
      '/images/project-wanderlust-3.jpg',
    ],
  },
  {
    id: 3,
    title: 'FitPulse',
    subtitle: 'Health & Fitness',
    description: 'Workout tracking with real-time heart rate zones and audio cues. Integrated with HealthKit and Apple Watch.',
    tags: ['HealthKit', 'Watch Connectivity', 'Animations', 'SwiftUI'],
    images: [
      '/images/project-fitpulse-1.jpg',
      '/images/project-fitpulse-2.jpg',
      '/images/project-fitpulse-3.jpg',
    ],
  },
];

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const intro = introRef.current;
    const cards = cardsRef.current;
    const projectsContainer = projectsRef.current;

    if (!section || !intro || !cards || !projectsContainer) return;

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

      // Title entrance
      const title = intro.querySelector('.intro-title');
      const subtitle = intro.querySelector('.intro-subtitle');
      const cardElements = cards.querySelectorAll('.preview-card');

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

      // Cards entrance with stagger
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

      // Exit animation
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

      // Project cards scroll animation
      const projectCards = projectsContainer.querySelectorAll('.project-card');
      projectCards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: '10vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              end: 'top 55%',
              scrub: 0.4,
            },
          }
        );

        const content = card.querySelector('.project-content');
        if (content) {
          gsap.fromTo(
            content,
            { x: '-6vw', opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 75%',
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
    <section ref={sectionRef} id="projects" className="relative bg-[#F4F6F8]">
      {/* Intro Section */}
      <div ref={introRef} className="relative w-full h-screen overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {/* Title */}
          <h2
            className="intro-title text-[44px] sm:text-[56px] lg:text-[72px] font-semibold text-[#0B0D10] text-center mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Selected Work
          </h2>
          <p className="intro-subtitle text-lg text-[#6B7280] text-center max-w-md px-6">
            Products, prototypes, and design systems.
          </p>

          {/* Preview Cards */}
          <div
            ref={cardsRef}
            className="absolute bottom-[10vh] left-0 right-0 flex justify-center items-end gap-4 lg:gap-8 px-4"
          >
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`preview-card relative rounded-[28px] overflow-hidden card-shadow transition-transform duration-300 hover:scale-105 ${
                  index === 1
                    ? 'w-[28vw] h-[38vh] lg:w-[22vw] lg:h-[34vh]'
                    : 'w-[24vw] h-[32vh] lg:w-[22vw] lg:h-[34vh] hidden sm:block'
                }`}
                style={{
                  transform: `rotate(${index === 0 ? -2 : index === 2 ? 2 : 0}deg)`,
                }}
              >
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-semibold">
                    {project.title} {project.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Projects */}
      <div ref={projectsRef} className="relative py-20 lg:py-32 px-6 lg:px-[8vw]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h3
              className="text-[32px] lg:text-[44px] font-semibold text-[#0B0D10] mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Featured Projects
            </h3>
            <p className="text-lg text-[#6B7280] max-w-xl">
              A mix of shipped apps, client work, and experiments.
            </p>
          </div>

          <div className="space-y-20 lg:space-y-32">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`project-card flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 lg:gap-16 items-center`}
              >
                {/* Image Slider */}
                <div className="w-full lg:w-3/5 h-[50vh] lg:h-[62vh]">
                  <ImageSlider images={project.images} alt={project.title} />
                </div>

                {/* Content */}
                <div className="project-content w-full lg:w-2/5">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-[#0B0D10]/5 rounded-full text-xs font-medium text-[#6B7280] mono uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h4
                    className="text-[28px] lg:text-[36px] font-semibold text-[#0B0D10] mb-2"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {project.title}
                  </h4>
                  <p className="text-[#3F8CFF] font-medium mb-4">
                    {project.subtitle}
                  </p>
                  <p className="text-[#6B7280] leading-relaxed mb-8">
                    {project.description}
                  </p>

                  <button className="group flex items-center gap-2 px-6 py-3 bg-[#0B0D10] text-white rounded-full font-medium text-sm hover:bg-[#3F8CFF] transition-all duration-300">
                    View Case Study
                    <ExternalLink
                      size={16}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
