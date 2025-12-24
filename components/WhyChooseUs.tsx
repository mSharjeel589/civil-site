// components/WhyChooseUsSoftShadow.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const WhyChooseUsSoftShadow = () => {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const points = [
    {
      id: 1,
      title: 'Quality & Compliance',
      position: 'left-top'
    },
    {
      id: 2,
      title: 'Skilled Engineering Team',
      position: 'right-top'
    },
    {
      id: 3,
      title: 'End-to-End MEP Solutions',
      position: 'left-middle'
    },
    {
      id: 4,
      title: 'Timely Project Delivery',
      position: 'right-middle'
    },
    {
      id: 5,
      title: 'Innovation & Sustainability',
      position: 'bottom-center'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6">
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your trusted partner for comprehensive MEP engineering solutions.
          </p>
        </div>

        {/* Image Container with Floating Points */}
        <div className="relative w-full h-[650px] md:h-[750px] mb-16 mx-auto max-w-5xl">
          {/* Main Image with soft shadow */}
          <div className="relative w-full h-full overflow-hidden ">
            <Image
              src="/images/chooseHero.svg"
              alt="Why Choose The Contrivers"
              fill
              className="object-cover"
              priority
            />
            {/* Subtle overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
          </div>

          {/* Floating Points with soft shadows */}
          {/* Point 1: Left Top */}
          <div 
            className="absolute -left-6 -top-6 md:-left-12 md:-top-12 flex items-center gap-4 bg-white p-5 rounded-2xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.1)] z-10 hover:scale-105 transition-all duration-300 hover:shadow-[0_15px_50px_-10px_rgba(0,0,0,0.15)] group"
            onMouseEnter={() => setHoveredPoint(1)}
            onMouseLeave={() => setHoveredPoint(null)}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(241,0,4,0.2)] group-hover:shadow-[0_6px_16px_rgba(241,0,4,0.3)] transition-shadow" style={{ backgroundColor: '#F100041F' }}>
              <svg className="w-7 h-7 group-hover:scale-110 transition-transform" style={{ color: '#F10004' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-black text-base md:text-lg whitespace-nowrap">Quality & Compliance</h3>
            </div>
          </div>

          {/* Point 2: Right Top */}
          <div 
            className="absolute -right-6 top-12 md:-right-12 md:top-16 flex items-center gap-4 bg-white p-5 rounded-2xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.1)] z-10 hover:scale-105 transition-all duration-300 hover:shadow-[0_15px_50px_-10px_rgba(0,0,0,0.15)] group"
            onMouseEnter={() => setHoveredPoint(2)}
            onMouseLeave={() => setHoveredPoint(null)}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(241,0,4,0.2)] group-hover:shadow-[0_6px_16px_rgba(241,0,4,0.3)] transition-shadow" style={{ backgroundColor: '#F100041F' }}>
              <svg className="w-7 h-7 group-hover:scale-110 transition-transform" style={{ color: '#F10004' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13 0A21.05 21.05 0 0012 6.5c-2.898 0-5.635.552-8.174 1.538A21.05 21.05 0 002 21h20v-1a6 6 0 00-9-5.197z" />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-black text-base md:text-lg whitespace-nowrap">Skilled Engineering Team</h3>
            </div>
          </div>

          {/* Point 3: Left Middle */}
          <div 
            className="absolute -left-6 top-1/3 md:-left-12 flex items-center gap-4 bg-white p-5 rounded-2xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.1)] z-10 hover:scale-105 transition-all duration-300 hover:shadow-[0_15px_50px_-10px_rgba(0,0,0,0.15)] group"
            onMouseEnter={() => setHoveredPoint(3)}
            onMouseLeave={() => setHoveredPoint(null)}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(241,0,4,0.2)] group-hover:shadow-[0_6px_16px_rgba(241,0,4,0.3)] transition-shadow" style={{ backgroundColor: '#F100041F' }}>
              <svg className="w-7 h-7 group-hover:scale-110 transition-transform" style={{ color: '#F10004' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-black text-base md:text-lg whitespace-nowrap">End-to-End MEP Solutions</h3>
            </div>
          </div>

          {/* Point 4: Right Middle */}
          <div 
            className="absolute -right-6 top-2/3 md:-right-12 flex items-center gap-4 bg-white p-5 rounded-2xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.1)] z-10 hover:scale-105 transition-all duration-300 hover:shadow-[0_15px_50px_-10px_rgba(0,0,0,0.15)] group"
            onMouseEnter={() => setHoveredPoint(4)}
            onMouseLeave={() => setHoveredPoint(null)}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(241,0,4,0.2)] group-hover:shadow-[0_6px_16px_rgba(241,0,4,0.3)] transition-shadow" style={{ backgroundColor: '#F100041F' }}>
              <svg className="w-7 h-7 group-hover:scale-110 transition-transform" style={{ color: '#F10004' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-black text-base md:text-lg whitespace-nowrap">Timely Project Delivery</h3>
            </div>
          </div>

          {/* Point 5: Bottom Center */}
          <div 
            className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-white p-5 rounded-2xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.1)] z-10 hover:scale-105 transition-all duration-300 hover:shadow-[0_15px_50px_-10px_rgba(0,0,0,0.15)] group"
            onMouseEnter={() => setHoveredPoint(5)}
            onMouseLeave={() => setHoveredPoint(null)}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(241,0,4,0.2)] group-hover:shadow-[0_6px_16px_rgba(241,0,4,0.3)] transition-shadow" style={{ backgroundColor: '#F100041F' }}>
              <svg className="w-7 h-7 group-hover:scale-110 transition-transform" style={{ color: '#F10004' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-black text-base md:text-lg whitespace-nowrap">Innovation & Sustainability</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSoftShadow;