import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import ScrollAnimation from '../components/ScrollAnimation';
import Image1 from "../assets/Images/ProjectsImage/Image1.png"
import Image2 from "../assets/Images/ProjectsImage/Image2.png"
import Image3 from "../assets/Images/ProjectsImage/Image3.png"
import Image4 from "../assets/Images/ProjectsImage/Image4.png"

const PROJECTS = [
  {
    id: '1',
    title: 'Modern Living Spaces',
    description:
      'Exclusive homes with premium amenities and prime locations. Gated community, smart home features.',
    image: Image1,
    category: 'Residential',
    features: ['Smart Home', 'Premium Amenities', 'Gated Community'],
    highlighted: true,
  },
  {
    id: '2',
    title: 'Prime Business Hubs',
    description:
      'High-end office spaces in strategic urban centers. Flexible layouts, top-tier accessibility.',
    image: Image2,
    category: 'Commercial',
    features: ['Flexible Layouts', 'Prime Location', 'Easy Accessibility'],
  },
  {
    id: '3',
    title: 'Scenic Coastal Retreats',
    description:
      'Elegant villas with breathtaking coastal views. Private beach access, infinity pools, lush landscapes.',
    image: Image3,
    category: 'Luxury',
    features: ['Beach Access', 'Infinity Pool', 'Ocean View'],
    highlighted: true,
  },
  {
    id: '4',
    title: 'Contemporary City Homes',
    description:
      'Modern apartments in vibrant metropolitan areas. Stylish design, nearby amenities, excellent location.',
    image: Image4,
    category: 'Urban',
    features: ['Modern Design', 'City Center', 'Nearby Amenities'],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <ScrollAnimation resetOnExit={true}>
          <div className="text-center mb-12 md:mb-16">
            <div className="mb-4 w-full flex items-center gap-4 justify-center">
              <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  letterSpacing: '2px',
                  color: '#666666',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                Featured Projects
              </span>
              <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2rem, 8vw, 3.5rem)',
                fontWeight: '700',
                lineHeight: '1.2',
                marginBottom: '16px',
                letterSpacing: '-0.02em',
              }}
            >
              <span
                style={{
                  color: '#FF6B35',
                  fontStyle: 'italic',
                  fontWeight: '700',
                  marginRight: '8px',
                }}
              >
                Featured
              </span>
              <span style={{ color: '#1a1a1a' }}>real estate projects</span>
            </h1>

            <p
              style={{
                fontSize: '16px',
                color: '#666666',
                maxWidth: '600px',
                margin: '0 auto',
                lineHeight: '1.6',
                letterSpacing: '0.3px',
              }}
            >
              Explore our premium real estate projects in prime locations.
            </p>
          </div>
        </ScrollAnimation>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {PROJECTS.map((project, index) => (
            <ScrollAnimation key={project.id} delay={index * 0.1} resetOnExit={true}>
              <div
                onMouseEnter={() => setSelectedProject(project.id)}
                onMouseLeave={() => setSelectedProject(null)}
                style={{
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease',
                  transform: selectedProject === project.id ? 'translateY(-8px)' : 'translateY(0)',
                }}
              >
                <div
                  style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    backgroundColor: 'white',
                    boxShadow:
                      selectedProject === project.id
                        ? '0 20px 40px rgba(0, 0, 0, 0.1)'
                        : '0 4px 12px rgba(0, 0, 0, 0.08)',
                    transition: 'box-shadow 0.3s ease',
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      height: '280px',
                      overflow: 'hidden',
                      backgroundColor: '#e5e5e5',
                    }}
                  >
                    <img
                      src={project.image || '/placeholder.svg'}
                      alt={project.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease',
                        transform: selectedProject === project.id ? 'scale(1.05)' : 'scale(1)',
                      }}
                    />

                    <div
                      style={{
                        position: 'absolute',
                        top: '16px',
                        right: '16px',
                        backgroundColor: '#FF6B35',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        letterSpacing: '0.5px',
                      }}
                    >
                      {project.category}
                    </div>
                  </div>

                  <div style={{ padding: '24px' }}>
                    <h3
                      style={{
                        fontSize: '18px',
                        fontWeight: '700',
                        color: '#1a1a1a',
                        marginBottom: '8px',
                        lineHeight: '1.4',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '14px',
                        color: '#666666',
                        marginBottom: '16px',
                        lineHeight: '1.5',
                        minHeight: '42px',
                      }}
                    >
                      {project.description}
                    </p>

                    {selectedProject === project.id && project.features && (
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '8px',
                          marginBottom: '16px',
                          animation: 'fadeIn 0.3s ease',
                        }}
                      >
                        {project.features.map((feature, idx) => (
                          <span
                            key={idx}
                            style={{
                              backgroundColor: '#f0f0f0',
                              color: '#FF6B35',
                              padding: '6px 12px',
                              borderRadius: '6px',
                              fontSize: '12px',
                              fontWeight: '600',
                              letterSpacing: '0.3px',
                            }}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: '#FF6B35',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'gap 0.3s ease',
                      }}
                      className="group"
                    >
                      View Details
                      <ChevronRight
                        style={{
                          width: '16px',
                          height: '16px',
                          transition: 'transform 0.3s ease',
                          transform: selectedProject === project.id ? 'translateX(4px)' : 'translateX(0)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation delay={0.4} resetOnExit={true}>
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <button
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 32px',
                backgroundColor: '#FF6B35',
                color: 'white',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 10px 24px rgba(255, 107, 53, 0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Explore All Projects
              <ChevronRight style={{ width: '18px', height: '18px' }} />
            </button>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.5} resetOnExit={true}>
          <div
            style={{
              marginTop: '24px',
              textAlign: 'center',
              fontSize: '13px',
              color: '#999999',
              letterSpacing: '0.5px',
            }}
          >
            Showing {PROJECTS.length} featured projects • Total portfolio: 50+ properties
          </div>
        </ScrollAnimation>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}