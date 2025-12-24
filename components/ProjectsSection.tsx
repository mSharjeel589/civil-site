// components/ProjectsCarouselSimple.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ProjectsCarouselSimple = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    { id: 1, name: 'Project 1', location: 'Karachi, Sindh', image: '/images/project1.jpg' },
    { id: 2, name: 'Project 2', location: 'Lahore, Punjab', image: '/images/project2.jpg' },
    { id: 3, name: 'Project 3', location: 'Islamabad Capital Territory', image: '/images/project3.jpg' },
    { id: 4, name: 'Project 4', location: 'Faisalabad, Punjab', image: '/images/project4.jpg' },
    { id: 5, name: 'Project 5', location: 'Rawalpindi, Punjab', image: '/images/project5.jpg' },
    { id: 6, name: 'Project 6', location: 'Multan, Punjab', image: '/images/project6.jpg' },
    { id: 7, name: 'Project 7', location: 'Hyderabad, Sindh', image: '/images/project7.jpg' }
  ];

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [projects.length]);

  const visibleProjects = [
    projects[currentIndex],
    projects[(currentIndex + 1) % projects.length],
    projects[(currentIndex + 2) % projects.length],
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Our Projects
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Successfully delivered projects across Pakistan.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative overflow-hidden">
          <div className="flex transition-transform duration-500 ease-in-out" 
               style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}>
            {projects.map((project, index) => (
              <div key={project.id} className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 px-4">
                <Link href={`/projects/${project.id}`} className="group block">
                  <div className="relative overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                    {/* Proper Rectangle Aspect Ratio: 1:1.5 */}
                    <div className="relative pb-[150%]"> {/* Height = 1.5 * width */}
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      
                      {/* Gradient Overlay */}
                      <div 
                        className="absolute inset-0"
                        style={{
                          background: 'linear-gradient(0deg, #1E3240 -7.9%, rgba(66, 77, 121, 0) 40.4%)'
                        }}
                      ></div>
                      
                      {/* Project Info */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          <span className="font-medium">{project.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentIndex === index ? 'bg-black' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center bg-black text-white px-8 py-3.5 rounded-lg font-bold hover:bg-gray-800 transition-colors"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCarouselSimple;