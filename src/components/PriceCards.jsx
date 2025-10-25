// PriceCards.jsx (Partial View)
const priceData = [
  {
    type: "1BHK",
    price: "AED 1.2M",
    rent: "AED 97,658 / year",
  },
  {
    type: "2BHK",
    price: "AED 1.8M",
    rent: "AED 150,000 / year",
  },
  {
    type: "3BHK",
    price: "AED 3M",
    rent: "AED 250,000 / year",
  },
  {
    type: "Villas",
    price: "AED 3.5M",
    // Note: This was updated in your prompt from 500k to 800k for Villas in UnitSection
    rent: "AED 500,000 / year", 
  },
];
// PriceCards.jsx (Partial View)

// ... (imports and priceData definition remains the same)

const PriceCards = ({ setSelectedUnit, selectedUnit }) => {
  return (
    <section className="py-10 px-4 bg-gray-100">
      <h3 className="text-xl font-semibold text-center mb-8">
        Starting Prices (Dubai Market 2025)
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto p-4 rounded-3xl shadow-inner bg-gray-200"> 
        {priceData.map((item, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedUnit(item.type)} 
            // Added hover:translate-y-[-2px] for a 'lift' effect on hover
            className={`
              p-4 rounded-xl text-left transition-all duration-300 font-medium
              ${selectedUnit === item.type 
                ? 'bg-blue-600 text-white shadow-inner transform scale-[0.98]' 
                : 'bg-gray-100 text-gray-800 shadow-md hover:shadow-xl transform hover:scale-[1.02] hover:-translate-y-0.5' // Animation added here
              }
            `}
          >
            <h4 className="text-lg font-bold mb-1">{item.type}</h4>
            <p className="font-semibold text-sm">
              Start from {item.price}
            </p>
            <p className="text-xs mt-1 opacity-70">Avg Rent: {item.rent}</p>
          </button>
        ))}
      </div>
    </section>
  );
};


export default PriceCards;