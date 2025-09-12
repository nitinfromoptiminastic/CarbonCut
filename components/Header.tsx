'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 z-50">
      <div className="px-10">
        <nav className="flex items-center justify-between py-4">
          {/* Logo - Left side with minimal gap */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Image 
                src="/CarbonCutLogo.svg" 
                alt="CarbonCut Logo" 
                width={32} 
                height={32}
                className="text-white"
              />
              <span className="text-2xl font-bold text-white">CarbonCut</span>
            </Link>
          </div>

          {/* Desktop Navigation - Right side */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-slate-300 hover:text-white font-medium transition-colors">
              Home
            </Link>
          
            <a href="#" className="text-slate-300 hover:text-white font-medium transition-colors">
              About
            </a>
            <a href="#" className="text-slate-300 hover:text-white font-medium transition-colors">
              Login
            </a>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-slate-800 mt-4 pt-4">
            <div className="space-y-3">
              <Link href="/" className="block text-slate-300 hover:text-white font-medium transition-colors">Home</Link>
              <a href="/marketing-calculator" className="block text-slate-300 hover:text-white font-medium transition-colors">Calculator</a>
              <a href="#" className="block text-slate-300 hover:text-white font-medium transition-colors">About</a>
              <a href="#" className="block text-slate-300 hover:text-white font-medium transition-colors">Login</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
