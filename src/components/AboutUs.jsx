import React from "react";
import ScrollAnimation from '../components/ScrollAnimation';
import Home from "../assets/Images/AboutUsImage/Home.png"

export default function AboutUs() {
  const stats = [
    {
      number: "25+",
      label: "Years experience",
      description: "Over 2 decades of expertise in real estate development and investment.",
    },
    {
      number: "50k",
      label: "Properties sold",
      description: "Successfully sold premium properties with high-quality design and functionality.",
    },
    {
      number: "27k",
      label: "Happy clients",
      description: "Trusted by thousands for property buying and selling experiences.",
    },
    {
      number: "17+",
      label: "Awards & Recognition",
      description: "Recognized for excellence in real estate and customer satisfaction.",
    },
  ];

  return (
    <div id="aboutUs" className="min-h-screen bg-white px-6 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollAnimation resetOnExit={true}>
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <p className="text-gray-600 text-xs tracking-widest font-semibold whitespace-nowrap">
                ABOUT US
              </p>
              <div className="flex-grow h-px bg-gray-300"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left - Title */}
              <ScrollAnimation delay={0.1} resetOnExit={true}>
                <div>
                  <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                    Your{" "}
                    <span className="italic text-orange-500">dream</span>
                    <br />
                    home awaits
                  </h1>
                </div>
              </ScrollAnimation>

              {/* Right Section*/}
              <ScrollAnimation delay={0.2} resetOnExit={true}>
                <div className="flex flex-col justify-start">
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    We provide premium real estate solutions, offering modern
                    homes in prime locations. Experience seamless buying with
                    expert guidance and exceptional service.
                  </p>
                  <button className="bg-red-600 hover:bg-red-700 transition-colors text-white px-8 py-2 rounded-full text-sm font-semibold w-fit">
                    Read More
                  </button>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </ScrollAnimation>

        {/* Main Content */}
        <ScrollAnimation delay={0.3} resetOnExit={true}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Section*/}
            <ScrollAnimation delay={0.4} resetOnExit={true}>
              <div className="flex items-center justify-center">
                <div className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden">
                  {/* Background Image */}
                  <img
                    src={Home}
                    alt="Dream home"
                    className="w-full h-full object-cover"
                  />
                  {/* Quote Card Overlay */}
                  <div className="absolute top-6 left-6 right-6 rounded-lg p-5 text-white">
                    <svg
                      className="w-6 h-6 mb-2 opacity-80"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.5-5-7-5S0 3.75 0 5v8c0 7 4 8 7 8z" />
                    </svg>
                    <p className="text-xs leading-relaxed font-medium">
                      Our Vision Statement:<br />
                      Commitment to quality, trust,<br />
                      and customer satisfaction.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            {/* Right Section - Stats Grid */}
            <ScrollAnimation delay={0.5} resetOnExit={true}>
              <div className="grid grid-cols-2 gap-8 auto-rows-max">
                {stats.map((stat, index) => (
                  <ScrollAnimation key={index} delay={0.1 * index} resetOnExit={true}>
                    <div className="flex flex-col p-6 rounded-xl shadow-lg">
                      <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                        {stat.number}
                      </h3>
                      <p className="text-gray-900 font-semibold text-sm mb-2">
                        {stat.label}
                      </p>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        {stat.description}
                      </p>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </ScrollAnimation>
          </div>
        </ScrollAnimation>
      </div>
    </div>
  );
}