import React from "react";
import ScrollAnimation from "./ScrollAnimation";
import { motion } from "framer-motion";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Broni Guden",
      title: "CEO, Payscale",
      avatar: "BG",
      company: "PAYSCALE",
      quote:
        "Amazing service! The team was punctual, knowledgeable, and fixed. Great customer support and top-notch expertise.",
      rating: 5,
    },
    {
      id: 2,
      name: "Ellen Serene",
      title: "CEO, Articto",
      avatar: "ES",
      company: "ARTICTO",
      quote:
        "Amazing service! The team was punctual, knowledgeable, and fixed. Great customer support and top-notch expertise.",
      rating: 4,
    },
    {
      id: 3,
      name: "Entan Lill",
      title: "CEO, TeamTalk",
      avatar: "EL",
      company: "TEAMTALK",
      quote:
        "Amazing service! The team was punctual, knowledgeable, and fixed. Great customer support and top-notch expertise.",
      rating: 5,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white" id="testimonials">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header with Animation */}
        <ScrollAnimation className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <div className="mb-6 md:mb-0">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              TESTIMONIALS
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Hear what <span className="font-light italic">clients</span> say
            </h1>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-full transition-all duration-200 shadow-sm"
          >
            View All Testimonials
          </motion.button>
        </ScrollAnimation>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <ScrollAnimation
              key={testimonial.id}
              delay={index * 0.15}
              yOffset={30}
              className="h-full"
            >
              <motion.div
                className="bg-white rounded-xl p-8 h-full flex flex-col shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
                whileHover={{ y: -5 }}
              >
                {/* Avatar, Info, and Company Badge*/}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-lg mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {testimonial.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                  {/* Company Badge */}
                  <div className="bg-white px-3 py-1 rounded-full border border-gray-200">
                    <span className="text-xs font-bold text-gray-800">
                      {testimonial.company}
                    </span>
                  </div>
                </div>
 
                <div className="bg-[#F5F5F5] p-6 rounded-lg space-y-4">
                  {/* Quote */}
                  <p className="text-gray-700 text-base leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>

                  {/* Rating */}
                  <div className="flex items-center pt-3 border-t border-gray-200">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonial.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-500">
                      {testimonial.rating}.0 Rating
                    </span>
                  </div>
                </div>
              </motion.div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
