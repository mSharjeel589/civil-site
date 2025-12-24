// components/AdditionalServicesGrid.tsx
import Image from 'next/image';
import Link from 'next/link';

const AdditionalServicesGrid = () => {
  const services = [
    {
      id: 1,
      image: '/images/card4.svg',
      title: 'Full MEP Schematic Design & Installation',
      description: 'Seamlessly manage MEP systems from schematic design to installation using innovative and energy-saving technology.'
    },
    {
      id: 2,
      image: '/images/card5.svg',
      title: 'Maintenance and After Sales Contracts',
      description: 'Reactive and preventative maintenance that protects your infrastructure investment.'
    }
  ];

  return (
    <section className="pb-16 md:pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-2 border-black overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {services.map((service, index) => (
              <div 
                key={service.id}
                className={`
                  bg-white p-8
                  ${index === 0 ? 'md:border-r-2 border-black' : ''}
                  ${index < services.length - 1 ? 'border-b-2 md:border-b-0' : ''}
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

                {/* Title */}
                <h3 className="text-xl font-bold text-black mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-8">
                  {service.description}
                </p>

                {/* Button */}
                <Link
                  href={`/services/${service.id + 3}`}
                  className="inline-flex items-center justify-center bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors w-full"
                >
                  View Service
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Need a custom solution for your project?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white text-black border-2 border-black px-8 py-3.5 rounded-lg font-bold hover:bg-black hover:text-white transition-colors"
          >
            Request Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AdditionalServicesGrid;