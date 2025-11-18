import React from 'react';
import ScrollAnimation from '../components/ScrollAnimation';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import Logo from '../assets/Images/NavbarImage/Logo.png';

const Footer = () => {
  // Navigation Links
  const exploreLinks = [
    { name: 'Home', url: '#home' },
    { name: 'About', url: '#aboutUs' },
    { name: 'contactUs', url: '#contact' },
    { name: 'Projects', url: '#projects' },
    { name: 'Testimonials', url: '#testimonials' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: <Facebook className="w-4 h-4 inline mr-2" />, url: '#' },
    { name: 'Instagram', icon: <Instagram className="w-4 h-4 inline mr-2" />, url: '#' },
    { name: 'LinkedIn', icon: <Linkedin className="w-4 h-4 inline mr-2" />, url: '#' },
    { name: 'TikTok', icon: <span className="w-4 h-4 inline-block mr-2">T</span>, url: '#' },
    { name: 'X', icon: <Twitter className="w-4 h-4 inline mr-2" />, url: '#' }
  ];

  const policyLinks = [
    { name: 'Terms & Conditions', url: '#' },
    { name: 'Privacy Policy', url: '#' }
  ];

  const contactInfo = [
    { 
      type: 'Call Us', 
      value: '+91 000 000', 
      icon: <Phone className="w-5 h-5 mt-1 text-orange-500 shrink-0" />,
      url: 'tel:+91000000'
    },
    { 
      type: 'Mail Us', 
      value: 'Contact@magnum.com', 
      icon: <Mail className="w-5 h-5 mt-1 text-orange-500 shrink-0" />,
      url: 'mailto:Contact@magnum.com'
    },
    { 
      type: 'Office Address', 
      value: '123 Real Estate Avenue, India, new delhi', 
      icon: <MapPin className="w-5 h-5 mt-1 text-orange-500 shrink-0" />,
      url: 'https://maps.google.com'
    }
  ];

  return (
    <footer className="bg-white text-black py-16 px-4 sm:px-6 lg:px-8">
      <ScrollAnimation>
        <div className="max-w-7xl mx-auto px-8 pt-8 w-full">
          <p className="text-xs font-semibold text-gray-500 tracking-wide">FOOTER</p>
          <div className="h-px bg-gray-200 w-full mt-2"></div>
        </div>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Left Section - Contact Info */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                Get in <span className="italic">touch</span> with us
              </h2>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <ScrollAnimation key={index} delay={0.1 * (index + 1)}>
                    <div className="flex items-start gap-4">
                      {item.icon}
                      <div>
                        <p className="font-semibold">{item.type}</p>
                        <a href={item.url} className="text-gray-600 hover:text-orange-500 transition-colors">
                          {item.value}
                        </a>
                      </div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>

            {/* Middle Section - Logo */}
            <div className="flex flex-col items-center justify-center">
              <ScrollAnimation delay={0.4}>
                <div className="flex items-center gap-2 mb-4">
                  <a href="#home" className="flex items-center gap-2">
                    <img 
                      src={Logo} 
                      alt="Magnum Foundations Logo" 
                      className="w-12 h-12 object-cover"
                    />
                    <span className="text-2xl font-bold">Magnum Foundations</span>
                  </a>
                </div>
              </ScrollAnimation>
            </div>

            {/* Right Section - Links */}
            <ScrollAnimation delay={0.5}>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Explore Links</h3>
                  <ul className="space-y-3 text-gray-600">
                    {exploreLinks.map((item) => (
                      <li key={item.name}>
                        <a 
                          href={item.url} 
                          className="hover:text-orange-500 transition-colors block"
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                  <ul className="space-y-3 text-gray-600">
                    {socialLinks.map((item) => (
                      <li key={item.name}>
                        <a 
                          href={item.url} 
                          className="hover:text-orange-500 transition-colors flex items-center"
                        >
                          {item.icon}
                          <span>{item.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          {/* Bottom Section */}
          <ScrollAnimation delay={0.6}>
            <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-600 text-sm mb-4 md:mb-0">
                2025 All Right Reserved by Magnum Foundation.
              </p>
              <div className="flex gap-6">
                {policyLinks.map((item, index) => (
                  <ScrollAnimation key={item.name} delay={0.6 + (index * 0.1)}>
                    <a 
                      href={item.url} 
                      className="text-gray-600 hover:text-orange-500 text-sm transition-colors"
                    >
                      {item.name}
                    </a>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </ScrollAnimation>
    </footer>
  );
};

export default Footer;