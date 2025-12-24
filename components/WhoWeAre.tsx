// components/WhoWeAreCompact.tsx
import Image from 'next/image';
import Link from 'next/link';

const WhoWeAreCompact = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Left Side - Image */}
          <div className="lg:w-1/2">
            <div className="relative h-[350px] md:h-[450px] w-full">
              <Image
                src="/images/whoWeAre.svg"
                alt="The Contrivers - Engineering Excellence"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="lg:w-1/2">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                Who we are?
              </h2>

              <p className="text-lg text-gray-300 leading-relaxed">
                <span className="text-white font-semibold">The Contrivers</span> is a premier engineering company dedicated to providing cutting-edge MEP solutions with a customer-centric approach. We combine technical expertise with innovative thinking to deliver sustainable and efficient engineering solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/about"
                  className="bg-white text-black border-2 border-white px-6 py-3 rounded font-bold hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex-1 text-center"
                >
                  Learn More
                </Link>
                
                <Link
                  href="/services"
                  className="bg-black text-white border-2 border-white px-6 py-3 rounded font-bold hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 flex-1 text-center"
                >
                  Our Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAreCompact;