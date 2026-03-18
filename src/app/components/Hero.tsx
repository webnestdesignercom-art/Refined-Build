import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 bg-[#FAFAF8]">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-24 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-10">
            <div className="space-y-8">
              <h1 
                className="leading-[1.15]"
                style={{ 
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  fontWeight: '600',
                  color: '#2A2A2A',
                  letterSpacing: '0.01em'
                }}
              >
                Refined Spaces.
                <br />
                Exceptional Craftsmanship.
              </h1>
              
              <p 
                className="max-w-[540px]"
                style={{ 
                  fontSize: '1.125rem',
                  fontWeight: '400',
                  color: '#3A3A3A',
                  lineHeight: '1.75',
                  letterSpacing: '0.005em'
                }}
              >
                World-class construction for discerning clients who demand precision, quality, and timeless elegance in every detail.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <button 
                className="px-10 py-4 bg-[#2A2A2A] text-[#FAFAF8] rounded-xl transition-all hover:bg-[#3A3A3A] hover:shadow-xl"
                style={{ 
                  fontSize: '1rem',
                  fontWeight: '500',
                  letterSpacing: '0.025em'
                }}
              >
                Request a Private Consultation
              </button>
              
              <button 
                className="px-10 py-4 bg-transparent text-[#2A2A2A] rounded-xl border-2 border-[#2A2A2A] transition-all hover:bg-[#2A2A2A] hover:text-[#FAFAF8]"
                style={{ 
                  fontSize: '1rem',
                  fontWeight: '500',
                  letterSpacing: '0.025em'
                }}
              >
                View Projects
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758448756880-01dbaf85597d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBob21lfGVufDF8fHx8MTc3MzI5MTc2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Luxury modern architecture"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Accent element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#C5A572] opacity-20 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
