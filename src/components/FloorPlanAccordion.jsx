// FloorPlanAccordion.jsx

import React, { useState } from "react";

const plans = ["1BHK", "2BHK", "3BHK", "Villas"];

// FloorPlanAccordion.jsx (Partial View)

// ... (imports and plans definition remains the same)

const FloorPlanAccordion = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-10 px-4 bg-gray-100">
      <h3 className="text-xl font-semibold text-center mb-8">
        Floorplans & Downloads
      </h3>
      <div className="space-y-3 max-w-4xl mx-auto p-4 rounded-3xl shadow-inner bg-gray-200">
        {plans.map((p, i) => (
          <div key={i} className="rounded-xl bg-gray-100 shadow-lg overflow-hidden"> {/* Added overflow-hidden for smooth transition */}
            <button
              className="w-full text-left px-4 py-4 flex justify-between items-center font-bold text-gray-800 rounded-xl transition-all duration-300 hover:bg-gray-200 transform active:scale-[0.99]" // Added active:scale-[0.99]
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="font-semibold">{p}</span>
              <span className="p-2 rounded-full bg-gray-200 shadow-md transform active:shadow-inner active:scale-90 transition-all">
                {open === i ? "−" : "+"}
              </span>
            </button>
            {/* The conditional rendering provides the smooth slide down effect. */}
            {open === i && (
              <div 
                className="p-4 bg-gray-50 rounded-b-xl border-t border-gray-200 animate-fadeIn"
                // Tailwind doesn't have a default 'fadeIn' but we'll simulate the slide down
                // For a proper slide down, you'd use a separate component like 'Disclosure' or dedicated CSS height transition.
                // Using a simple opacity fade for now:
                style={{
                    animation: 'fadeIn 0.4s ease-out'
                }}
              >
                <p className="text-sm mb-3">
                  Tap below to download {p} floorplan (PDF).
                </p>
                <button 
                    className="bg-blue-600 text-white px-5 py-2 rounded-xl shadow-md hover:bg-blue-700 transition-colors transform active:shadow-inner active:scale-95">
                  Download {p} PDF
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FloorPlanAccordion;

// NOTE: For the 'animate-fadeIn' to work, you would need to add keyframes to your Tailwind configuration
// or global CSS. Without that, the simple opacity/transform on click will still make it look snappier.