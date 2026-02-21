import { Star } from 'lucide-react';
import Navbar from "../pages/navbar.jsx"
import LandingImage from "../assets/Images/HomePage/LandingPage.png"
import LandingImageLayer from "../assets/Images/HomePage/LandingPageLayer.png"
import ScrollAnimation from '../components/ScrollAnimation';

export default function Home() {
  return (
    <div className="w-full">
      <Navbar />
      <ScrollAnimation resetOnExit={true}>
        <section
          id="home"
          className="relative w-full h-screen flex items-center justify-start"
        >
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src={LandingImage} 
              alt="Landing Background" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Layered Image */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src={LandingImageLayer} 
              alt="Landing Layer" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 md:pt-32">
            <div className="max-w-2xl">
              {/* Label */}
              <ScrollAnimation delay={0.2} resetOnExit={true}>
                <p className="text-white text-sm font-semibold tracking-widest mb-4 md:mb-6">
                  EXCLUSIVE HOMES
                </p>
              </ScrollAnimation>

              {/* Main Heading */}
              <ScrollAnimation delay={0.3} resetOnExit={true}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
                  The Art of <span className="text-orange-500">Fine</span> Living. Built for Generations
                </h1>
              </ScrollAnimation>

              {/* Description */}
              <ScrollAnimation delay={0.4} resetOnExit={true}>
                <p className="text-gray-200 text-sm sm:text-base mb-8 md:mb-10 max-w-xl leading-relaxed">
                  creating enduring, generational wealth
through real estate by securing and developing extraordinary land parcels into
lasting assetss, and prime locations. Find the perfect place to live and invest today.
                </p>
              </ScrollAnimation>

              {/* CTA Button */}
              <ScrollAnimation delay={0.5} resetOnExit={true}>
                <button 
                  onClick={() => {
                    const projectsSection = document.getElementById('projects');
                    if (projectsSection) {
                      projectsSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="px-6 py-3 bg-white cursor-pointer text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors text-sm md:text-base"
                >
                  Explore Listings
                </button>
              </ScrollAnimation>

              {/* Customer Rating Section */}
              <ScrollAnimation delay={0.6} resetOnExit={true}>
                <div className="mt-12 md:mt-16 flex items-center gap-3">
                  {/* Profile Avatars */}
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-400 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-500 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-600 rounded-full border-2 border-white"></div>
                  </div>

                  {/* Rating Info */}
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="text-white text-xs md:text-sm font-semibold">4.9 Customer Ratings</span>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>
      </ScrollAnimation>
    </div>
  );
}