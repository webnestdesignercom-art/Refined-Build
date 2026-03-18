import { useState } from 'react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#process', label: 'Process' },
    { href: '#projects', label: 'Projects' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[rgba(42,42,42,0.08)]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between h-20 lg:h-24">

          {/* Logo */}
          <span
            className="tracking-[0.05em]"
            style={{ fontSize: '1.125rem', fontWeight: '600', color: '#2A2A2A' }}
          >
            REFINED BUILD
          </span>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-12">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#C5A572]"
                style={{ fontSize: '0.9375rem', fontWeight: '400', color: '#2A2A2A', letterSpacing: '0.01em' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <button
            className="hidden md:block px-8 py-3.5 bg-[#2A2A2A] text-[#FAFAF8] rounded-xl transition-all hover:bg-[#3A3A3A] hover:shadow-lg"
            style={{ fontSize: '0.9375rem', fontWeight: '500', letterSpacing: '0.02em' }}
          >
            Contact
          </button>

          {/* Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-0.5 bg-[#2A2A2A] transition-all duration-300"
              style={{ transform: isOpen ? 'translateY(8px) rotate(45deg)' : 'none' }}
            />
            <span
              className="block w-6 h-0.5 bg-[#2A2A2A] transition-all duration-300"
              style={{ opacity: isOpen ? 0 : 1 }}
            />
            <span
              className="block w-6 h-0.5 bg-[#2A2A2A] transition-all duration-300"
              style={{ transform: isOpen ? 'translateY(-8px) rotate(-45deg)' : 'none' }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: isOpen ? '400px' : '0' }}
      >
        <div className="px-6 pb-6 pt-2 bg-[#FAFAF8] border-t border-[rgba(42,42,42,0.08)]">
          <nav className="flex flex-col gap-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 rounded-xl text-[#2A2A2A] hover:bg-[rgba(42,42,42,0.05)] transition-colors"
                style={{ fontSize: '1rem', fontWeight: '400' }}
              >
                {link.label}
              </a>
            ))}
            <button
              className="mt-3 w-full px-8 py-3.5 bg-[#2A2A2A] text-[#FAFAF8] rounded-xl transition-all hover:bg-[#3A3A3A]"
              style={{ fontSize: '0.9375rem', fontWeight: '500' }}
            >
              Contact
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}