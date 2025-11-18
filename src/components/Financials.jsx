import React from 'react';
import ScrollAnimation from '../components/ScrollAnimation';
import Home from "../assets/Images/Financials/Home.png"

export default function Financials() {
  return (
    <div id="financials" className="min-h-screen bg-red-600 text-white font-sans">
      {/* Header Section */}
      <ScrollAnimation resetOnExit={true}>
        <div className="px-8 md:px-16 pt-12 pb-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight max-w-2xl">
              Our results in<br />tangible numbers
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <button className="px-6 py-2 bg-white text-red-600 rounded-full font-semibold hover:bg-gray-100 transition whitespace-nowrap">
                Get started
              </button>
              <button  className="px-6 py-2 border-2 border-white text-white rounded-full font-semibold hover:bg-red-700 transition whitespace-nowrap">
                <a href="#aboutUs">About company</a>
              </button>
            </div>
          </div>
        </div>
      </ScrollAnimation>

      {/* Main Image Section */}
      <ScrollAnimation delay={0.2} resetOnExit={true}>
        <div className="px-8 md:px-16 mb-16">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={Home}
              alt="Grand manor estate with spheres"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </ScrollAnimation>

      {/* Statistics Section */}
      <ScrollAnimation delay={0.3} resetOnExit={true}>
        <div className="px-8 md:px-16 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Business Expansion */}
            <ScrollAnimation delay={0.4} resetOnExit={true}>
              <div>
                <p className="text-sm uppercase tracking-wide font-semibold opacity-90 mb-3">
                  Business expansion
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <h2 className="text-5xl font-bold">65%</h2>
                  <span className="text-2xl font-light">+</span>
                </div>
                <p className="text-sm opacity-80">
                  Expansion by helping brands scale in new markets
                </p>
              </div>
            </ScrollAnimation>

            {/* Capital Raised */}
            <ScrollAnimation delay={0.5} resetOnExit={true}>
              <div>
                <p className="text-sm uppercase tracking-wide font-semibold opacity-90 mb-3">
                  Capital raised
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <h2 className="text-5xl font-bold">4,5B</h2>
                  <span className="text-2xl font-light">+</span>
                </div>
                <p className="text-sm opacity-80">
                  Customers choose our platform to grow sustainably
                </p>
              </div>
            </ScrollAnimation>

            {/* Team Members */}
            <ScrollAnimation delay={0.6} resetOnExit={true}>
              <div>
                <p className="text-sm uppercase tracking-wide font-semibold opacity-90 mb-3">
                  Team members
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <h2 className="text-5xl font-bold">10K</h2>
                  <span className="text-2xl font-light">+</span>
                </div>
                <p className="text-sm opacity-80">
                  Talented team members support clients
                </p>
              </div>
            </ScrollAnimation>

            {/* Customer Satisfaction */}
            <ScrollAnimation delay={0.7} resetOnExit={true}>
              <div>
                <p className="text-sm uppercase tracking-wide font-semibold opacity-90 mb-3">
                  Customer satisfaction
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <h2 className="text-5xl font-bold">99%</h2>
                  <span className="text-2xl font-light">+</span>
                </div>
                <p className="text-sm opacity-80">
                  Satisfaction thanks to results and seamless experiences
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </ScrollAnimation>
    </div>
  );
}