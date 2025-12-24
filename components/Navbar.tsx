// components/Navbar.tsx
import Link from 'next/link';
import React from 'react';

const Navbar = () => {
  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-4 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Section - Left */}
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors">
            Logo
          </Link>
        </div>

        {/* Navigation Links - Right */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.slice(0, -1).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-gray-700 hover:text-gray-900 transition-colors duration-200 font-medium"
            >
              {item.name}
            </Link>
          ))}
          
          {/* Contact Us Button */}
          <Link
            href="/contact"
            className="font-bold border border-black px-6 py-2.5 rounded-md hover:bg-black hover:text-white transition-all duration-300 text-sm"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-gray-700 hover:text-gray-900 p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;