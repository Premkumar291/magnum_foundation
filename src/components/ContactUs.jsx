import { useState } from 'react';
import ScrollAnimation from '../components/ScrollAnimation';
import ContactImage from '../assets/Images/ContactUs/Fountain.png';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
    setFormData({ firstName: '', lastName: '', subject: '', message: '' });
  };

  return (
    <div id="contactUs" className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Side - Image */}
          <ScrollAnimation resetOnExit={true}>
            <div className="flex justify-center lg:justify-start">
              <div className="w-full max-w-md lg:max-w-full rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={ContactImage}
                  alt="Luxury home with fountain"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </ScrollAnimation>

          {/* Right Side - Contact Form */}
          <ScrollAnimation delay={0.2} resetOnExit={true}>
            <div className="w-full">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Let's talk about<br />your project.
              </h1>
              <p className="text-gray-600 text-base mb-8">
                Need help with your SEO or content? We've helped 200+ business improve their traffic.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First and Last Name Row */}
                <ScrollAnimation delay={0.3} resetOnExit={true}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Last name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                </ScrollAnimation>

                {/* Subject */}
                <ScrollAnimation delay={0.4} resetOnExit={true}>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                </ScrollAnimation>

                {/* Message */}
                <ScrollAnimation delay={0.5} resetOnExit={true}>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write the message..."
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      required
                    />
                  </div>
                </ScrollAnimation>

                {/* Submit Button */}
                <ScrollAnimation delay={0.6} resetOnExit={true}>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200 inline-block"
                  >
                    Send a Message
                  </button>
                </ScrollAnimation>
              </form>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </div>
  );
}