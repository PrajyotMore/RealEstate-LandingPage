// LeadFormSection.jsx

import React from "react";

const LeadFormSection = () => {
  return (
    <section className="relative py-12 px-4 bg-cover bg-center" 
    style={{
      backgroundImage: "url('https://pooja-theharvest.com/images/formbg.jpg')",
    }}>
      
      {/* Lead Form and Call to Action */}
      <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-gray-200 shadow-xl border border-gray-300">
        <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Enquire Now & Get Instant Brochure
        </h3>
        
        <form className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Input 1: Full Name */}
          <div className="md:col-span-1">
            <input
              type="text"
              placeholder="Enter Full Name"
              className="w-full px-4 py-3 rounded-xl bg-gray-100 shadow-inner border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"
              required
            />
          </div>

          {/* Input 2: Email */}
          <div className="md:col-span-1">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full px-4 py-3 rounded-xl bg-gray-100 shadow-inner border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"
              required
            />
          </div>

          {/* Input 3: Phone Number */}
          <div className="md:col-span-1">
            <input
              type="tel"
              placeholder="Enter Phone Number"
              className="w-full px-4 py-3 rounded-xl bg-gray-100 shadow-inner border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"
              required
            />
          </div>

          {/* Submit Button (Neumorphic) */}
          <div className="md:col-span-1">
            <button
              type="submit"
              className="w-full px-4 py-3 rounded-xl bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 transition-all duration-300 transform active:shadow-inner active:scale-95"
            >
              Submit & View
            </button>
          </div>
        </form>

        <p className="text-xs text-gray-500 mt-3 text-center">
            *We respect your privacy. By submitting, you agree to receive updates from The Emirates estates dubai.
        </p>
      </div>

      {/* Value Proposition Section (Benefits of Investing) */}
      <div class="max-w-4xl mx-auto mt-12">
    
    <div class="p-8 rounded-3xl bg-gray-100 shadow-xl border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Column 1: Benefits List */}
        <div class="p-4">
            <h4 class="text-2xl font-bold mb-5 text-blue-700">
                Why Invest with Emirates Estates Dubai
            </h4>
            <ul class="space-y-4 text-gray-700">
                {/* Soft UI List Items - Increased spacing for clarity */}
                {["High Rental Yield (12-18%)", "Bank Loan & Easy Payment Plans", "Guaranteed Capital Appreciation", "Projected 100% ROI in 3-5 years", "Long-Term Passive Income"].map((item, index) => (
                    <li key={index} class="flex items-start text-lg animate-fadeIn" style={{animationDelay: `${index * 50}ms`}}>
                        <span class="h-2 w-2 mt-2 mr-3 bg-blue-500 rounded-full shadow-inner flex-shrink-0"></span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>

        {/* Column 2: Image/Visual (Neumorphic Style Container) */}
        <div class="p-4 rounded-3xl bg-gray-200 shadow-inner relative overflow-hidden">
            <img 
                src="https://cdn.thewirecutter.com/wp-content/media/2022/05/sofa-buying-guide-2048px-burrow.jpg?auto=webp&quality=75&width=1024"
                alt="Modern Dubai investment property"
                class="w-full h-auto rounded-2xl object-cover shadow-lg transform hover:scale-[1.05] transition-transform duration-500"
            />
        </div>

    </div>
</div>
    </section>
  );
};

export default LeadFormSection;