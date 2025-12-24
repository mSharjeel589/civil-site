// components/HeroSectionMinimal.tsx
import Image from 'next/image';
import Link from 'next/link';

const HeroSectionMinimal = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              A Foundation for{' '}
              <span className="text-blue-600">Better Tomorrow</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Engineering excellence in MEP (Mechanical, Electrical & Plumbing) 
              Schematic Design & Execution.
            </p>
            
            <p className="text-xl font-semibold text-gray-800 mb-10">
              Reliable. Sustainable. Innovative.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="inline-flex items-center justify-center bg-black text-white px-8 py-3.5 rounded-md font-bold hover:bg-gray-800 transition-colors duration-300 group"
              >
                Explore Services
                <svg 
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M17 8l4 4m0 0l-4 4m4-4H3" 
                  />
                </svg>
              </Link>
              
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border-2 border-gray-900 text-gray-900 px-8 py-3.5 rounded-md font-bold hover:bg-gray-900 hover:text-white transition-colors duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="lg:w-1/2">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/heroImage.svg"
                alt="MEP Engineering Solutions"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Optional overlay for better text contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/5"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionMinimal;