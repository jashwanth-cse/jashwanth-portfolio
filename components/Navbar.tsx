'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { BiSolidMessageRoundedDots, BiSolidLayer } from 'react-icons/bi';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="absolute top-0 inset-x-0 z-50 transition-all duration-300 bg-transparent py-4 md:py-8">
      <div className="max-w-7xl mx-auto px-8 md:px-14 lg:px-20 flex items-center justify-between relative">
        <Link href="/" className="flex flex-col group leading-none">
          <span className="font-bold text-[1.65rem] tracking-tight text-white mb-0.5" style={{ fontFamily: 'var(--font-display)' }}>Jashwanth J</span>
          <span className="font-medium text-[1rem] tracking-wide bg-gradient-to-r from-pink-500 to-violet-500 text-transparent bg-clip-text" style={{ fontFamily: 'var(--font-display)' }}>portfolio</span>
        </Link>

        <div className="flex items-center gap-8 lg:gap-12">
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[16px] font-medium text-gray-300">
            <Link href="/#skills" className="hover:text-white transition-colors">Skills</Link>
            <Link href="/#projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="/#experience" className="hover:text-white transition-colors">Experience</Link>
            <Link href="/#achievements" className="hover:text-white transition-colors">Achievements</Link>
          </nav>
          <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-[12px] bg-gradient-to-br from-pink-500 to-violet-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.4)] transition-transform active:scale-95"
            aria-label="Toggle menu"
          >
            <BiSolidLayer className="w-5 h-5 text-white" />
          </button>

          <a href="#contact" className="relative inline-flex items-center justify-center p-[1.5px] overflow-hidden rounded-[12px] group transition-all shadow-[0_0_15px_rgba(236,72,153,0.15)] hover:shadow-[0_0_25px_rgba(236,72,153,0.3)]">
            <span className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-500" />
            <span className="relative flex items-center justify-center gap-2 h-10 px-0 w-10 md:w-auto md:px-5 text-[15px] font-medium text-white bg-[#0A0A0A] backdrop-blur-2xl rounded-[11px] transition-all group-hover:bg-[#0A0A0A]/50 group-hover:backdrop-blur-md">
              <BiSolidMessageRoundedDots className="w-5 h-5 text-white" />
              <span className="hidden md:inline">Contact</span>
            </span>
          </a>
        </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0A0A0A]/95 backdrop-blur-2xl border-b border-white/10 py-6 px-6 flex flex-col gap-6 shadow-2xl animate-in slide-in-from-top-2 fade-in duration-200">
          <Link href="/#skills" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-300 hover:text-white transition-colors">Skills</Link>
          <Link href="/#projects" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-300 hover:text-white transition-colors">Projects</Link>
          <Link href="/#experience" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-300 hover:text-white transition-colors">Experience</Link>
          <Link href="/#achievements" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-300 hover:text-white transition-colors">Achievements</Link>
        </div>
      )}
    </header>
  )
}
