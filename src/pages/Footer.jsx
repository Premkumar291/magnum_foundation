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

  const officeInfo = [
    { type: 'Corporate Office (HQ)', location: 'Hyderabad' },
    { type: 'Registered Office', location: 'Chennai' },
    { type: 'Operational Centers', location: 'Bangalore | Coimbatore | Kochi' }
  ];

  const contactInfo = [
    { 
      type: 'Call Us', 
      value: '+91 7550137390 , +91 9841636960', 
      icon: <Phone className="w-5 h-5 mt-1 text-orange-500 shrink-0" />,
      url: 'tel:+917550137390'
    },
    { 
      type: 'Mail Us', 
      value: 'Magnumfoundations.co.in@gmail.com', 
      icon: <Mail className="w-5 h-5 mt-1 text-orange-500 shrink-0" />,
      url: 'mailto:Magnumfoundations.co.in@gmail.com'
    },
    { 
      type: 'Office Address', 
      value: 'No 5 , lake view street,first lane,\nKasthuribai nagar,Adyar,Chennai-600085', 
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
                        <a href={item.url} className="text-gray-600 hover:text-orange-500 transition-colors whitespace-pre-wrap">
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

            {/* Right Section - Office Info */}
            <ScrollAnimation delay={0.5}>
              <div>
                <h3 className="text-lg font-semibold mb-4">Office Details</h3>
                <table className="w-full border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">Office Type</th>
                      <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-gray-700">Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {officeInfo.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800">{item.type}</td>
                        <td className="border border-gray-300 px-4 py-2 text-sm text-gray-600">{item.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollAnimation>
          </div>

          {/* Bottom Section */}
          <ScrollAnimation delay={0.6}>
            <div className="border-t border-gray-200 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center mb-6">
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

              {/* Follow Us Section */}
              <div className="flex items-center justify-center gap-8 pt-4">
                <span className="text-sm font-semibold text-gray-600">Follow Us:</span>
                {socialLinks.map((item) => (
                  <a 
                    key={item.name}
                    href={item.url} 
                    className="text-gray-600 hover:text-orange-500 transition-colors flex items-center gap-1"
                  >
                    {item.icon}
                    <span className="text-sm">{item.name}</span>
                  </a>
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