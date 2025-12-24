// components/ServicesSectionGrid.tsx
import Image from 'next/image';
import Link from 'next/link';

const ServicesSectionGrid = () => {
  const services = [
    {
      id: 1,
      image: '/images/card1.svg',
      title: 'HVAC Engineering Services',
      description: 'Specialized HVAC systems with automated controls tailored for Pakistan\'s climate and energy regulations.'
    },
    {
      id: 2,
      image: '/images/card2.svg',
      title: 'Plumbing Engineering Services',
      description: 'From water supply to fire protection, our plumbing designs integrate efficiency, safety, and sustainability.'
    },
    {
      id: 3,
      image: '/images/card3.svg',
      title: 'Electrical Engineering Services',
      description: 'Concept to commissioning—our electrical systems are reliable, efficient, and regulation-compliant.'
    }
  ];

  return (
    <section className="pt-16 md:pt-24" style={{ backgroundColor: '#F100041F' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-black pt-6 mb-6">
            Our Services
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            From HVAC to full MEP design and execution, discover a full spectrum of 
            sustainable and cost-effective engineering services.
          </p>
        </div>

        {/* Remove bottom border so it connects with section below */}
        <div className="border-x-2 border-t-2 border-black overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {services.map((service, index) => (
              <div 
                key={service.id}
                className={`
                  bg-white p-8
                  ${index !== services.length - 1 ? 'border-r-2 border-black' : ''}
                  ${index < services.length - 1 ? 'border-b-2 md:border-b-0 lg:border-b-0' : ''}
                  ${index === 1 ? 'md:border-r-2 border-black' : ''}
                `}
              >
                {/* Image */}
                <div className="relative h-48 w-full mb-6 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-fit"
                  />
                </div>

                <h3 className="text-xl font-bold text-black mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-8">
                  {service.description}
                </p>

                <Link
                  href={`/services/${service.id}`}
                  className="inline-flex items-center justify-center bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors w-full"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSectionGrid;