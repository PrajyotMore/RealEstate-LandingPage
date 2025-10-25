/* eslint-disable no-irregular-whitespace */
// UnitSection.jsx (Partial View)
const unitData = [
  {
    type: "1BHK",
    desc: "Compact modern layouts ideal for investors & professionals. High rental yield and easy maintenance.",
    price: "AED 1.2M - AED 1.8M",
    rent: "AED 97,658 / year",
  },
  {
    type: "2BHK",
    desc: "Perfect balance of space & resale value. Popular among small families & sharers.",
    price: "AED 1.8M - AED 2.8M",
    rent: "AED 150,000 / year",
  },
  {
    type: "3BHK",
    desc: "Spacious layouts with balcony & views, ideal for families seeking comfort.",
    price: "AED 3M - AED 5M",
    rent: "AED 250,000 / year",
  },
  {
    type: "Villa",
    desc: "Luxury living with private gardens & high appreciation potential.",
    price: "AED 3.5M - AED 25M+",
    rent: "AED 800,000 / year",
  },
];
// UnitSection.jsx (Partial View)

// ... (imports and unitData definition remains the same)

const UnitSection = ({ selectedUnit }) => {
  return (
    <section className="py-10 px-4 bg-gray-100">
      <h3 className="text-2xl font-semibold text-center mb-8">Property Types</h3>
      <div className="space-y-6 max-w-4xl mx-auto">
        {unitData.map((unit, index) => (
          <div 
            key={index} 
            // Added animation: opacity-0 for initial hide, transform translate-y-4
            // and transition to smoothly move and fade in.
            style={{ animationDelay: `${index * 50}ms` }} 
            className={`
              rounded-3xl p-6 transition-all duration-500 border border-gray-200 
              opacity-100 transform translate-y-0
              ${selectedUnit === unit.type 
                ? 'bg-blue-50 shadow-lg border-blue-300 transform scale-[1.01]' 
                : 'bg-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transform' // Added lift animation on hover
              }
            `}
          >
            <h4 className="text-2xl font-extrabold mb-2 text-blue-800">
              {unit.type}
            </h4>
            <p className="text-sm text-gray-700 mb-4">{unit.desc}</p>
            <p className="text-sm font-semibold">
              Price Range: <span className="text-gray-800">{unit.price}</span>
            </p>
            <p className="text-sm font-semibold mb-3">
              Avg Rent: <span className="text-gray-800">{unit.rent}</span>
            </p>
            <button 
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl font-medium shadow-md hover:bg-blue-700 transition-colors transform active:shadow-inner active:scale-[0.98]">
              Enquire {unit.type}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UnitSection;