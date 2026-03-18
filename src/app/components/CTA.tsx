import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="bg-[#2A2A2A] py-32 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <div className="max-w-[900px] mx-auto text-center space-y-12">
          <div className="space-y-8">
            <h2 
              className="leading-[1.2]"
              style={{ 
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: '600',
                color: '#FAFAF8',
                letterSpacing: '0.01em'
              }}
            >
              Ready to Build Your
              <br />
              Exceptional Space?
            </h2>
            
            <p 
              className="max-w-[640px] mx-auto"
              style={{ 
                fontSize: '1.125rem',
                fontWeight: '400',
                color: '#E8E6E3',
                lineHeight: '1.75',
                letterSpacing: '0.005em'
              }}
            >
              Let's discuss your vision and explore how we can bring it to life with precision, quality, and timeless design.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-4">
            <button 
              className="px-10 py-4 bg-[#C5A572] text-[#2A2A2A] rounded-xl transition-all hover:bg-[#D4B584] hover:shadow-xl flex items-center gap-3 group"
              style={{ 
                fontSize: '1rem',
                fontWeight: '500',
                letterSpacing: '0.025em'
              }}
            >
              Schedule Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
            </button>
            
            <button 
              className="px-10 py-4 bg-transparent text-[#FAFAF8] rounded-xl border-2 border-[#FAFAF8] transition-all hover:bg-[#FAFAF8] hover:text-[#2A2A2A]"
              style={{ 
                fontSize: '1rem',
                fontWeight: '500',
                letterSpacing: '0.025em'
              }}
            >
              View Our Work
            </button>
          </div>

          {/* Contact Info */}
          <div className="pt-12 space-y-6">
            <div className="h-px w-32 bg-[#C5A572] mx-auto opacity-50"></div>
            
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <a 
                href="mailto:contact@refinedbuild.com"
                className="transition-colors hover:text-[#C5A572]"
                style={{ 
                  fontSize: '0.9375rem',
                  fontWeight: '400',
                  color: '#E8E6E3',
                  letterSpacing: '0.01em'
                }}
              >
                contact@refinedbuild.com
              </a>
              
              <div className="hidden sm:block w-px h-4 bg-[#C5A572] opacity-30"></div>
              
              <a 
                href="tel:+639171234567"
                className="transition-colors hover:text-[#C5A572]"
                style={{ 
                  fontSize: '0.9375rem',
                  fontWeight: '400',
                  color: '#E8E6E3',
                  letterSpacing: '0.01em'
                }}
              >
                +63 917 123 4567
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 mt-24 pt-12 border-t border-[rgba(255,255,255,0.1)]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p 
            style={{ 
              fontSize: '0.875rem',
              fontWeight: '400',
              color: '#A0A0A0',
              letterSpacing: '0.01em'
            }}
          >
            © 2026 Refined Build. All rights reserved.
          </p>
          
          <div className="flex gap-8">
            <a 
              href="#"
              className="transition-colors hover:text-[#C5A572]"
              style={{ 
                fontSize: '0.875rem',
                fontWeight: '400',
                color: '#A0A0A0',
                letterSpacing: '0.01em'
              }}
            >
              Privacy Policy
            </a>
            <a 
              href="#"
              className="transition-colors hover:text-[#C5A572]"
              style={{ 
                fontSize: '0.875rem',
                fontWeight: '400',
                color: '#A0A0A0',
                letterSpacing: '0.01em'
              }}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
