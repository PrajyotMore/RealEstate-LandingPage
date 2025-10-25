import React, { useState, useEffect } from "react";

const images = [
  "https://keltandcorealty.com/wp-content/uploads/2025/05/dubai-marina-real-estate-investment-guide.webp",
"https://media.licdn.com/dms/image/v2/D4D12AQFUQk0hHhF19w/article-cover_image-shrink_720_1280/B4DZYejhE1HABI-/0/1744269352195?e=2147483647&v=beta&t=2sIm90I3-KwxQ0JVz9EmkXAPDCKUblhsC3fcQ08ZHjI",
"https://homelanderps3.s3.me-central-1.amazonaws.com/1750240063567-file-1724866585.jpg"

];

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % images.length
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section 
      className="relative overflow-hidden h-[400px] sm:h-[500px] md:h-[600px] flex items-center justify-center"
    >
      {/* Image Container for Sliding Effect */}
      <div 
        className="absolute inset-0 flex transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
      >
        {images.map((imgSrc, idx) => (
          <div 
            key={idx} 
            className="w-full h-full flex-shrink-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${imgSrc}')` }}
          ></div>
        ))}
      </div>

      {/* Overlay for text readability */}
      {/* <div className="absolute inset-0 bg-black/60 transition-opacity duration-1000"></div>  */}
      
      {/* Content Container (remains the same) */}
      <div class="relative z-10 text-white p-6 rounded-3xl bg-opacity-10 shadow-2xl backdrop-blur-md border border-gray-500 text-center mx-4"> 
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          Smart Dubai Homes — 1BHK to Villas
        </h2>
        <p class="text-sm sm:text-base mb-8 font-light drop-shadow-md">
          Modern finishes • Investment-ready • Payment plans available
        </p>
        <div class="flex justify-center gap-4 mt-8">
          <button class="bg-blue-600 px-6 py-3 rounded-xl text-white font-medium hover:bg-blue-700 shadow-inner hover:shadow-lg transition-all duration-300 transform active:scale-95 hover:scale-[1.05]">
            Enquire Now
          </button>
          <button class="bg-gray-200 text-gray-800 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform active:shadow-inner active:scale-95 hover:scale-[1.05]">
            Download Price Sheet
          </button>
        </div>
      </div>
       {/* Navigation dots - Neumorphic style */}
       <div className="absolute bottom-6 left-0 right-0 flex justify-center z-10 space-x-3">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentImageIndex(idx)}
            className={`
              h-3 w-3 rounded-full transition-all duration-300 transform
              ${currentImageIndex === idx 
                ? 'bg-blue-500 shadow-inner-lg scale-90' 
                : 'bg-gray-200 shadow-md hover:shadow-lg' 
              }
            `}
            aria-label={`Go to slide ${idx + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;