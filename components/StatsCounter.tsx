// components/StatsCounterAuto.tsx
'use client';

import { useEffect, useState } from 'react';

const StatsCounterAuto = () => {
  const [yearsCount, setYearsCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  const [clientsCount, setClientsCount] = useState(0);

  useEffect(() => {
    // Animate years of experience to 25
    let years = 0;
    const yearsInterval = setInterval(() => {
      years++;
      setYearsCount(years);
      if (years >= 25) {
        clearInterval(yearsInterval);
      }
    }, 50);

    // Animate projects to 13
    let projects = 0;
    const projectsInterval = setInterval(() => {
      projects++;
      setProjectsCount(projects);
      if (projects >= 13) {
        clearInterval(projectsInterval);
      }
    }, 60);

    // Animate clients satisfaction to 99
    let clients = 0;
    const clientsInterval = setInterval(() => {
      clients++;
      setClientsCount(clients);
      if (clients >= 99) {
        clearInterval(clientsInterval);
      }
    }, 20);

    return () => {
      clearInterval(yearsInterval);
      clearInterval(projectsInterval);
      clearInterval(clientsInterval);
    };
  }, []);

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Our Track Record
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Numbers that reflect our commitment to excellence and client satisfaction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="text-5xl md:text-6xl font-semibold text-black mb-3">
              {yearsCount}<span className="text-blue-600">+</span>
            </div>
            <h3 className="text-xl font-medium text-black mb-2">
              Years of Experience
            </h3>
            <p className="text-gray-600">Industry expertise</p>
          </div>
          
          <div className="text-center p-6">
            <div className="text-5xl md:text-6xl font-semibold text-black mb-3">
              {projectsCount}<span className="text-blue-600">+</span>
            </div>
            <h3 className="text-xl font-medium text-black mb-2">
              Previous Projects
            </h3>
            <p className="text-gray-600">Successfully delivered</p>
          </div>
          
          <div className="text-center p-6">
            <div className="text-5xl md:text-6xl font-semibold text-black mb-3">
              {clientsCount}<span className="text-blue-600">%</span>
            </div>
            <h3 className="text-xl font-medium text-black mb-2">
              Satisfied Clients
            </h3>
            <p className="text-gray-600">Client satisfaction rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsCounterAuto;