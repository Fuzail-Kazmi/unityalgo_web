'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import Link from 'next/link';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-hidden ${isScrolled
        ? 'bg-white/95 backdrop-blur-sm shadow-md'
        : 'bg-linear-to-r from-gray-50 to-white'
        }`}
    >
      <div className="container mx-auto px-2 md:px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo />

          <nav className="hidden md:flex items-center gap-8 md:pt-2">
            <Link href="/">
              <button className="text-[#222222] hover:text-[#7B0F0F] transition-colors cursor-pointer group">
                Home
                <div className="bg-[#7B0F0F] h-0.5 w-0 group-hover:w-full transition-all duration-500"></div>
              </button>
            </Link>
            <Link href="#services">
              <button
                className="text-[#222222] hover:text-[#7B0F0F] transition-colors cursor-pointer group"
              >
                Services
                <div className="bg-[#7B0F0F] h-0.5 w-0 group-hover:w-full transition-all duration-500"></div>

              </button>
            </Link>

            <Link href="/about-us">
              <button

                className="text-[#222222] hover:text-[#7B0F0F] transition-colors cursor-pointer group"
              >
                About Us
                <div className="bg-[#7B0F0F] h-0.5 w-0 group-hover:w-full transition-all duration-500"></div>

              </button>
            </Link>

            <Link href="/#contact">
              <button
                className="text-[#222222] hover:text-[#7B0F0F] transition-colors cursor-pointer group"
              >
                Contact
                <div className="bg-[#7B0F0F] h-0.5 w-0 group-hover:w-full transition-all duration-500"></div>

              </button>
            </Link>
          </nav>



          <Link href="/#contact">
            <Button
              className="bg-[#7B0F0F] hover:bg-[#A51212] text-white px-3 md:px-6 transition-colors text-xs md:text-sm"
            >
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
