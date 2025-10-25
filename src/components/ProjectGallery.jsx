// ProjectGallery.jsx

import React from "react";

const galleryImages = [
  '	https://pooja-theharvest.com/images/commercial-office-space-gallery-1.jpg',
  '	https://pooja-theharvest.com/images/commercial-office-space-gallery-2.jpg',
  '	https://pooja-theharvest.com/images/commercial-office-space-gallery-3.jpg',
  '	https://pooja-theharvest.com/images/commercial-office-space-gallery-4.jpg',
  'https://pooja-theharvest.com/images/commercial-office-space-gallery-5.jpg',
  'https://pooja-theharvest.com/images/commercial-office-space-gallery-6.jpg',
];

// This component will receive a 'scrollToForm' prop
const ProjectGallery = ({ scrollToForm }) => {
  return (
    <section className="py-12 px-4 bg-gray-100">
      <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">
        Project Gallery
      </h3>

      <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4">
        {galleryImages.map((image, index) => (
          <div 
            key={index} 
            className="rounded-xl overflow-hidden bg-gray-100 shadow-xl cursor-pointer
                       transform hover:scale-105 transition-transform duration-300 relative group"
            onClick={scrollToForm} // Attach the scroll function here
          >
            <img 
              src={image} 
              alt={`Gallery image ${index + 1}`} 
              className="w-full h-40 sm:h-48 object-cover object-center 
                         group-hover:brightness-75 transition-filter duration-300"
            />
            {/* Optional overlay text on hover */}
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg font-bold">Enquire Now</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectGallery;