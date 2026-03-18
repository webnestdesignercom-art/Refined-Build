import { MessageSquare, Lightbulb, HardHat, KeyRound } from 'lucide-react';

export function Process() {
  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'Consultation',
      description: 'We begin by understanding your vision, requirements, and expectations in detail.'
    },
    {
      number: '02',
      icon: Lightbulb,
      title: 'Design',
      description: 'Our team crafts detailed plans that balance aesthetics, functionality, and your budget.'
    },
    {
      number: '03',
      icon: HardHat,
      title: 'Construction',
      description: 'Expert execution with meticulous attention to every detail and regular updates.'
    },
    {
      number: '04',
      icon: KeyRound,
      title: 'Handover',
      description: 'Final inspections and seamless transfer, ensuring complete satisfaction.'
    }
  ];

  return (
    <section id="process" className="bg-[#FAFAF8] py-32 lg:py-40">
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
            Our Process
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
            How We Work
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div 
                key={index}
                className="relative group"
              >
                {/* Connector line - hidden on last item */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[calc(100%-2rem)] w-[calc(100%+0.5rem)] h-[2px] bg-gradient-to-r from-[#E8E6E3] to-transparent"></div>
                )}
                
                <div className="relative space-y-6">
                  {/* Number and Icon */}
                  <div className="flex items-start gap-4">
                    <span 
                      className="leading-none opacity-20"
                      style={{ 
                        fontSize: '3.5rem',
                        fontWeight: '600',
                        color: '#2A2A2A',
                        letterSpacing: '0.01em'
                      }}
                    >
                      {step.number}
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F5F1EC] flex items-center justify-center group-hover:bg-[#C5A572] transition-colors">
                      <Icon className="w-6 h-6 text-[#2A2A2A] group-hover:text-white transition-colors" strokeWidth={1.5} />
                    </div>
                    
                    <h3 
                      style={{ 
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: '#2A2A2A',
                        letterSpacing: '0.015em'
                      }}
                    >
                      {step.title}
                    </h3>
                    
                    <p 
                      style={{ 
                        fontSize: '0.9375rem',
                        fontWeight: '400',
                        color: '#3A3A3A',
                        lineHeight: '1.7',
                        letterSpacing: '0.005em'
                      }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
