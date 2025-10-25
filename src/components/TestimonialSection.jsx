// TestimonialSection.jsx

import React, { useState, useEffect } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The process was seamless and the return on investment exceeded my expectations. The Harvest Dubai delivers premium homes with zero hassle.",
    name: "Aisha Al Marzooqi",
    unit: "3BHK Investor",
  },
  {
    quote: "Moving our family into the Villa was the best decision. The private garden and smart home features are truly luxurious. Highly recommend!",
    name: "David Chen",
    unit: "Luxury Villa Owner",
  },
  {
    quote: "Perfect for a professional. High rental yield and the property management is excellent. A compact modern layout that works.",
    name: "Omar Hassan",
    unit: "1BHK Resident",
  },
];

const TestimonialSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-scroll animation effect
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000); // Change testimonial every 6 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="py-12 px-4 bg-gray-100">
      <h3 className="text-2xl font-bold text-center mb-10 text-gray-800">
        What Our Clients Say
      </h3>

      <div className="max-w-3xl mx-auto relative">
        <div className="flex justify-center items-center overflow-hidden h-72">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className={`
                absolute w-full p-8 rounded-3xl bg-gray-100 shadow-xl border border-gray-200 
                transition-all duration-700 ease-in-out transform 
                // Positioning logic for the carousel effect
                ${index === currentTestimonial ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 scale-95'}
                ${index < currentTestimonial ? '-translate-x-full' : ''}
                ${index > currentTestimonial ? 'translate-x-full' : ''}
              `}
              style={{ 
                  zIndex: index === currentTestimonial ? 10 : 1, // Keep current on top
                  // Ensure inactive cards are moved off-screen for a smooth fade
                  left: index === currentTestimonial ? '0' : (index < currentTestimonial ? '-100%' : '100%'),
                  transform: index === currentTestimonial ? 'scale(1)' : 'scale(0.95)',
                }}
            >
              <Quote className="text-blue-500 mb-4 h-8 w-8" />
              <p className="italic text-lg text-gray-700 mb-6 leading-relaxed">
                "{t.quote}"
              </p>
              <div className="text-right">
                <p className="font-bold text-lg text-blue-600">− {t.name}</p>
                <p className="text-sm text-gray-500">{t.unit}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-12 space-x-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentTestimonial(idx)}
              // Neumorphic dot style: pressed when active, extruded when inactive
              className={`
                h-3 w-3 rounded-full transition-all duration-300 transform
                ${currentTestimonial === idx 
                  ? 'bg-blue-600 shadow-inner scale-90' // Pressed
                  : 'bg-gray-200 shadow-md hover:shadow-lg' // Extruded
                }
              `}
              aria-label={`View testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;