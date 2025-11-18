import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from "../assets/Images/NavbarImage/Logo.png"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Define navigation items as an array
  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#aboutUs' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Projects', href: '#projects' },
    { name: 'Financials', href: '#financials' },
  ];

  return (
    <div className="w-full">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img 
                  src={Logo} 
                  alt="Magnum Foundations Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-white font-bold text-lg hidden sm:inline">Magnum Foundations</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a 
                  key={item.name}
                  href={item.href}
                  className="text-white hover:text-orange-400 transition-colors text-sm"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Contact Button (Desktop) */}
            <div className="hidden md:block">
              <button className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors">
                <a href="#contactUs">Contact Us</a>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <a 
                  key={item.name}
                  href={item.href}
                  className="text-white hover:text-orange-400 transition-colors text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <button 
                className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                
                <a href="#contactUs">Contact Us</a>
              </button>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}