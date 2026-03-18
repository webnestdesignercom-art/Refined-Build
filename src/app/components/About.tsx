export function About() {
  return (
    <section id="about" className="bg-[#F5F1EC] py-32 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <div className="max-w-[900px] mx-auto text-center space-y-10">
          <div className="space-y-6">
            <p 
              className="uppercase tracking-[0.2em]"
              style={{ 
                fontSize: '0.8125rem',
                fontWeight: '500',
                color: '#C5A572',
                letterSpacing: '0.2em'
              }}
            >
              About Us
            </p>
            
            <h2 
              className="leading-[1.3]"
              style={{ 
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: '600',
                color: '#2A2A2A',
                letterSpacing: '0.015em'
              }}
            >
              Building Excellence Since 2010
            </h2>
          </div>

          <div className="space-y-8 max-w-[720px] mx-auto">
            <p 
              style={{ 
                fontSize: '1.125rem',
                fontWeight: '400',
                color: '#3A3A3A',
                lineHeight: '1.8',
                letterSpacing: '0.005em'
              }}
            >
              We are a premier construction firm specializing in luxury residential and commercial developments. Our commitment to exceptional craftsmanship and attention to detail has established us as the trusted choice for discerning clients throughout the Philippines and internationally.
            </p>
            
            <p 
              style={{ 
                fontSize: '1.0625rem',
                fontWeight: '400',
                color: '#3A3A3A',
                lineHeight: '1.8',
                letterSpacing: '0.005em'
              }}
            >
              Every project we undertake is a testament to our dedication to quality, precision, and timeless design.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-12 max-w-[800px] mx-auto">
            <div className="space-y-3">
              <p 
                style={{ 
                  fontSize: '3rem',
                  fontWeight: '600',
                  color: '#2A2A2A',
                  letterSpacing: '0.01em'
                }}
              >
                150+
              </p>
              <p 
                style={{ 
                  fontSize: '0.9375rem',
                  fontWeight: '400',
                  color: '#3A3A3A',
                  letterSpacing: '0.02em'
                }}
              >
                Projects Completed
              </p>
            </div>
            
            <div className="space-y-3">
              <p 
                style={{ 
                  fontSize: '3rem',
                  fontWeight: '600',
                  color: '#2A2A2A',
                  letterSpacing: '0.01em'
                }}
              >
                14
              </p>
              <p 
                style={{ 
                  fontSize: '0.9375rem',
                  fontWeight: '400',
                  color: '#3A3A3A',
                  letterSpacing: '0.02em'
                }}
              >
                Years of Excellence
              </p>
            </div>
            
            <div className="space-y-3">
              <p 
                style={{ 
                  fontSize: '3rem',
                  fontWeight: '600',
                  color: '#2A2A2A',
                  letterSpacing: '0.01em'
                }}
              >
                100%
              </p>
              <p 
                style={{ 
                  fontSize: '0.9375rem',
                  fontWeight: '400',
                  color: '#3A3A3A',
                  letterSpacing: '0.02em'
                }}
              >
                Client Satisfaction
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
