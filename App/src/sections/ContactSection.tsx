import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Github, Linkedin, Twitter, Send, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contactCards = [
  { name: 'Email', icon: Mail, image: '/images/contact-email.jpg', link: 'mailto:hello@codecraft.dev' },
  { name: 'GitHub', icon: Github, image: '/images/contact-github.jpg', link: 'https://github.com/codecraft' },
  { name: 'LinkedIn', icon: Linkedin, image: '/images/contact-linkedin.jpg', link: 'https://linkedin.com/in/codecraft' },
];

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const intro = introRef.current;
    const cards = cardsRef.current;
    const form = formRef.current;

    if (!section || !intro || !cards || !form) return;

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
      const cardElements = cards.querySelectorAll('.contact-card');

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

      // Form animation
      const formBlock = form.querySelector('.form-block');
      const linkItems = form.querySelectorAll('.link-item');

      gsap.fromTo(
        formBlock,
        { y: '10vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 0.4,
          },
        }
      );

      linkItems.forEach((item, index) => {
        gsap.fromTo(
          item,
          { x: '6vw', opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: form,
              start: 'top 75%',
              end: 'top 50%',
              scrub: 0.4,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section ref={sectionRef} id="contact" className="relative">
      {/* Intro Section */}
      <div ref={introRef} className="relative w-full h-screen overflow-hidden bg-[#F4F6F8]">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2
            className="intro-title text-[40px] sm:text-[52px] lg:text-[64px] font-semibold text-[#0B0D10] text-center mb-4 px-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Let's Build Together
          </h2>
          <p className="intro-subtitle text-lg text-[#6B7280] text-center max-w-lg px-6">
            Open to collaborations, contracts, and full-time roles.
          </p>

          {/* Contact Cards */}
          <div
            ref={cardsRef}
            className="absolute bottom-[10vh] left-0 right-0 flex justify-center items-end gap-4 lg:gap-8 px-4"
          >
            {contactCards.map((contact, index) => (
              <a
                key={contact.name}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`contact-card relative rounded-[28px] overflow-hidden card-shadow transition-all duration-300 hover:scale-105 ${
                  index === 1
                    ? 'w-[28vw] h-[38vh] lg:w-[22vw] lg:h-[34vh]'
                    : 'w-[24vw] h-[32vh] lg:w-[22vw] lg:h-[34vh] hidden sm:block'
                }`}
                style={{
                  transform: `rotate(${index === 0 ? -2 : index === 2 ? 2 : 0}deg)`,
                }}
              >
                <img
                  src={contact.image}
                  alt={contact.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                  <contact.icon size={18} className="text-white" />
                  <p className="text-white text-sm font-semibold">
                    {contact.name}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div ref={formRef} className="relative py-20 lg:py-32 px-6 lg:px-[8vw] bg-[#0B0D10]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div className="form-block">
              <h3
                className="text-[32px] lg:text-[40px] font-semibold text-[#F4F6F8] mb-4"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Get in Touch
              </h3>
              <p className="text-[#6B7280] mb-8">
                Tell me what you're building. I reply within 1–2 business days.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#F4F6F8] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#1a1d22] border border-[#2a2d32] rounded-xl text-[#F4F6F8] placeholder-[#6B7280] focus:outline-none focus:border-[#3F8CFF] focus:ring-1 focus:ring-[#3F8CFF] transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#F4F6F8] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#1a1d22] border border-[#2a2d32] rounded-xl text-[#F4F6F8] placeholder-[#6B7280] focus:outline-none focus:border-[#3F8CFF] focus:ring-1 focus:ring-[#3F8CFF] transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#F4F6F8] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-[#1a1d22] border border-[#2a2d32] rounded-xl text-[#F4F6F8] placeholder-[#6B7280] focus:outline-none focus:border-[#3F8CFF] focus:ring-1 focus:ring-[#3F8CFF] transition-all resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex items-center gap-2 px-8 py-4 bg-[#3F8CFF] text-white rounded-full font-semibold text-sm hover:bg-[#2A7AEE] transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : isSubmitted ? (
                    'Message Sent!'
                  ) : (
                    <>
                      Send Message
                      <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Links */}
            <div className="lg:pl-12">
              <h4
                className="text-[20px] font-semibold text-[#F4F6F8] mb-6"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Connect
              </h4>

              <div className="space-y-4">
                {[
                  { name: 'hello@codecraft.dev', icon: Mail, href: 'mailto:hello@codecraft.dev' },
                  { name: 'github.com/codecraft', icon: Github, href: 'https://github.com/codecraft' },
                  { name: 'linkedin.com/in/codecraft', icon: Linkedin, href: 'https://linkedin.com/in/codecraft' },
                  { name: '@codecraft_dev', icon: Twitter, href: 'https://twitter.com/codecraft_dev' },
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-item group flex items-center justify-between p-4 bg-[#1a1d22] rounded-xl border border-[#2a2d32] hover:border-[#3F8CFF] transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <link.icon size={20} className="text-[#6B7280] group-hover:text-[#3F8CFF] transition-colors" />
                      <span className="text-[#F4F6F8] text-sm">{link.name}</span>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-[#6B7280] group-hover:text-[#3F8CFF] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-20 pt-8 border-t border-[#2a2d32]">
            <p className="text-center text-[#6B7280] text-sm">
              © 2026 CodeCraft. Built with care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
