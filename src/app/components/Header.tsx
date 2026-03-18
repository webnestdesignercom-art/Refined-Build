export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[rgba(42,42,42,0.08)]">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <div className="flex items-center">
            <span 
              className="tracking-[0.05em]" 
              style={{ 
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#2A2A2A'
              }}
            >
              REFINED BUILD
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            <a 
              href="#about" 
              className="transition-colors hover:text-[#C5A572]"
              style={{ 
                fontSize: '0.9375rem',
                fontWeight: '400',
                color: '#2A2A2A',
                letterSpacing: '0.01em'
              }}
            >
              About
            </a>
            <a 
              href="#services" 
              className="transition-colors hover:text-[#C5A572]"
              style={{ 
                fontSize: '0.9375rem',
                fontWeight: '400',
                color: '#2A2A2A',
                letterSpacing: '0.01em'
              }}
            >
              Services
            </a>
            <a 
              href="#process" 
              className="transition-colors hover:text-[#C5A572]"
              style={{ 
                fontSize: '0.9375rem',
                fontWeight: '400',
                color: '#2A2A2A',
                letterSpacing: '0.01em'
              }}
            >
              Process
            </a>
            <a 
              href="#projects" 
              className="transition-colors hover:text-[#C5A572]"
              style={{ 
                fontSize: '0.9375rem',
                fontWeight: '400',
                color: '#2A2A2A',
                letterSpacing: '0.01em'
              }}
            >
              Projects
            </a>
          </nav>

          {/* CTA Button */}
          <button 
            className="hidden md:block px-8 py-3.5 bg-[#2A2A2A] text-[#FAFAF8] rounded-xl transition-all hover:bg-[#3A3A3A] hover:shadow-lg"
            style={{ 
              fontSize: '0.9375rem',
              fontWeight: '500',
              letterSpacing: '0.02em'
            }}
          >
            Contact
          </button>
        </div>
      </div>
    </header>
  );
}
