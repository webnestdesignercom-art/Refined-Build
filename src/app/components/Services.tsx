import { Home, Building2, Hammer, ClipboardList } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Home,
      title: 'Luxury Residential Construction',
      description: 'Bespoke homes designed and built to the highest standards of quality and elegance.'
    },
    {
      icon: Building2,
      title: 'High-End Commercial Developments',
      description: 'Premium commercial spaces that embody sophistication and functionality.'
    },
    {
      icon: Hammer,
      title: 'Renovation & Remodeling',
      description: 'Transform existing spaces with precision craftsmanship and refined aesthetics.'
    },
    {
      icon: ClipboardList,
      title: 'Project Management',
      description: 'Comprehensive oversight ensuring timely delivery and exceptional results.'
    }
  ];

  return (
    <section id="services" className="bg-[#FAFAF8] py-32 lg:py-40">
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
            Our Services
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
            What We Offer
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-[1200px] mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl p-10 lg:p-12 border border-[rgba(42,42,42,0.08)] hover:border-[#C5A572] transition-all hover:shadow-xl group"
              >
                <div className="space-y-6">
                  <div className="w-14 h-14 rounded-xl bg-[#F5F1EC] flex items-center justify-center group-hover:bg-[#C5A572] transition-colors">
                    <Icon className="w-7 h-7 text-[#2A2A2A] group-hover:text-white transition-colors" strokeWidth={1.5} />
                  </div>
                  
                  <h3 
                    style={{ 
                      fontSize: '1.375rem',
                      fontWeight: '600',
                      color: '#2A2A2A',
                      letterSpacing: '0.01em',
                      lineHeight: '1.4'
                    }}
                  >
                    {service.title}
                  </h3>
                  
                  <p 
                    style={{ 
                      fontSize: '1rem',
                      fontWeight: '400',
                      color: '#3A3A3A',
                      lineHeight: '1.7',
                      letterSpacing: '0.005em'
                    }}
                  >
                    {service.description}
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
