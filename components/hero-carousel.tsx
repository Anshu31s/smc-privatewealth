'use client';

import { useEffect, useState } from 'react';

const slides = [
  {
    eyebrow: 'SMC Private Wealth',
    title: 'Building Wealth Enriching Lives',
    description: 'Manage Your Investments with Ease & Expertise',
    image: '/images/home-slider1.jpg',
    position: 'center center',
  },
  {
    eyebrow: 'SMC Private Wealth',
    title: 'Taking Care of Your Finances with Passion & Precision',
    description: '',
    image: '/images/home-slider2.jpg',
    position: 'center center',
  },
  {
    eyebrow: 'SMC Private Wealth',
    title: 'You relax when wealth experts are working for you.',
    description: '',
    image: '/images/home-slider3.jpg',
    position: 'center center',
  },
  {
    eyebrow: 'SMC Private Wealth',
    title: 'Building a Lifelong Relationship of Trust & Admiration',
    description: '',
    image: '/images/home-slider4.jpg',
    position: 'center center',
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section aria-label="Featured wealth management highlights" className="relative isolate flex min-h-[484px] w-full items-center overflow-hidden bg-[#082b4c] sm:min-h-[550px] lg:min-h-[594px]">
      {slides.map((slide, index) => <div key={slide.title} aria-hidden="true" className={`absolute inset-0 -z-20 bg-cover transition-opacity duration-1000 ${index === active ? 'opacity-100' : 'opacity-0'}`} style={{ backgroundImage: `url('${slide.image}')`, backgroundPosition: slide.position }} />)}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061a30]/82 via-[#082b4c]/46 to-[#082b4c]/8" />
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-20 pt-16 sm:px-12 sm:pb-20 sm:pt-20 lg:px-20">
        <div key={active} className="max-w-2xl animate-[hero-in_500ms_ease-out_both] text-white">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#ecd9a5] sm:text-xs"><span className="h-px w-8 bg-[#ecd9a5]/80" aria-hidden="true" />{slides[active].eyebrow}</p>
          <h1 className="mt-5 max-w-2xl text-4xl font-normal leading-[1.08] tracking-[-0.035em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.22)] sm:mt-6 sm:text-5xl lg:text-6xl">{slides[active].title}</h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-white/85 sm:mt-5 sm:text-base sm:leading-7">{slides[active].description}</p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-6 flex flex-row items-center justify-center gap-2.5 sm:inset-x-auto sm:bottom-auto sm:right-8 sm:top-1/2 sm:-translate-y-1/2 sm:flex-col sm:gap-3 lg:right-12" role="group" aria-label="Choose carousel slide">
        {slides.map((slide, index) => <button key={slide.title} type="button" onClick={() => setActive(index)} aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`} aria-current={active === index} className={`h-1.5 rounded-full transition-all duration-300 ${active === index ? 'w-7 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/90'}`} />)}
      </div>
    </section>
  );
}

