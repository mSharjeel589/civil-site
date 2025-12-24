// components/NavbarWithMobile.tsx
'use client';

import Link from 'next/link';
import React, { useState } from 'react';

const NavbarWithMobile = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-4 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <Link 
          href="/" 
          className="text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors"
        >
          Logo
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.slice(0, -1).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-gray-700 hover:text-gray-900 transition-colors duration-200 font-medium text-[15px]"
            >
              {item.name}
            </Link>
          ))}
          
          <Link
            href="/contact"
            className="font-bold border border-black px-6 py-2.5 rounded-md hover:bg-black hover:text-white transition-all duration-300 text-sm hover:scale-105 active:scale-95"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-700 hover:text-gray-900 p-2 rounded-md hover:bg-gray-100 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 animate-slideDown">
          <div className="px-4 py-3 space-y-2">
            {navItems.slice(0, -1).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block font-medium text-gray-700 hover:text-gray-900 py-3 px-4 rounded-md hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="block font-bold border border-black py-3 px-4 rounded-md hover:bg-black hover:text-white transition-colors text-center mt-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarWithMobile;