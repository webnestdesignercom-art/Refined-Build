import { ImageWithFallback } from './figma/ImageWithFallback';

export function FeaturedProjects() {
  const projects = [
    {
      title: 'Modern Residence',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1758448756880-01dbaf85597d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBob21lfGVufDF8fHx8MTc3MzI5MTc2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Commercial Tower',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1746574155464-4595c5daa719?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb21tZXJjaWFsJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzczMjkxNzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Interior Transformation',
      category: 'Renovation',
      image: 'https://images.unsplash.com/photo-1769738204142-35ce7b6ea0e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMHJlbm92YXRpb258ZW58MXx8fHwxNzczMjkxNzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  return (
    <section id="projects" className="bg-[#F5F1EC] py-32 lg:py-40">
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
            Featured Work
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
            Selected Projects
          </h2>
          
          <p 
            className="max-w-[600px] mx-auto"
            style={{ 
              fontSize: '1rem',
              fontWeight: '400',
              color: '#3A3A3A',
              lineHeight: '1.7',
              letterSpacing: '0.005em'
            }}
          >
            A curated showcase of our recent work, demonstrating our commitment to excellence and refined design.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group cursor-pointer"
            >
              <div className="space-y-5">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white shadow-lg group-hover:shadow-2xl transition-all">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="space-y-2 px-1">
                  <p 
                    className="uppercase"
                    style={{ 
                      fontSize: '0.75rem',
                      fontWeight: '500',
                      color: '#C5A572',
                      letterSpacing: '0.15em'
                    }}
                  >
                    {project.category}
                  </p>
                  
                  <h3 
                    style={{ 
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#2A2A2A',
                      letterSpacing: '0.01em'
                    }}
                  >
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
