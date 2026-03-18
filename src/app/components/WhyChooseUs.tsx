import { Award, Shield, Users, Sparkles } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Award,
      title: 'Uncompromising Quality',
      description: 'Premium materials and world-class craftsmanship'
    },
    {
      icon: Shield,
      title: 'Proven Reliability',
      description: 'On-time delivery with complete transparency'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Seasoned professionals dedicated to excellence'
    },
    {
      icon: Sparkles,
      title: 'Tailored Solutions',
      description: 'Customized approach for every unique project'
    }
  ];

  return (
    <section className="bg-[#F5F1EC] py-32 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <div className="text-center space-y-6 mb-20">
          <p 
            className="uppercase"
            style={{ 
              fontSize: '0.8125rem',
              fontWeight: '500',
              color: '#C5A572',
              letterSpacing: '0.2em'
            }}
          >
            Why Choose Us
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
            The Refined Build Difference
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div 
                key={index}
                className="text-center space-y-5"
              >
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <Icon className="w-8 h-8 text-[#C5A572]" strokeWidth={1.5} />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 
                    style={{ 
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#2A2A2A',
                      letterSpacing: '0.015em'
                    }}
                  >
                    {reason.title}
                  </h3>
                  
                  <p 
                    style={{ 
                      fontSize: '0.9375rem',
                      fontWeight: '400',
                      color: '#3A3A3A',
                      lineHeight: '1.6',
                      letterSpacing: '0.005em'
                    }}
                  >
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
