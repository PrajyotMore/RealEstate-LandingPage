import { useRef, useState } from 'react'
import './App.css'
import FloorPlanAccordion from './components/FloorPlanAccordion'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import PriceCards from './components/PriceCards'
import UnitSection from './components/UnitSection'
import TestimonialSection from './components/TestimonialSection'
import LeadFormSection from './components/LeadFormSection'
import ProjectGallery from './components/ProjectGallery'

function App() {
  const [selectedUnit, setSelectedUnit] = useState("1BHK"); // State to track selected unit
  const leadFormRef = useRef(null); // Create a ref for the LeadFormSection

  // Function to scroll to the LeadFormSection
  const scrollToLeadForm = () => {
    if (leadFormRef.current) {
      leadFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <div className="font-sans bg-gray-100 text-gray-900 overflow-x-hidden">
      <Navbar/>
      <HeroSection/>
      <LeadFormSection ref={leadFormRef} />
      <PriceCards setSelectedUnit={setSelectedUnit} selectedUnit={selectedUnit} />
      {/* Pass selected unit state to UnitSection */}
      <UnitSection selectedUnit={selectedUnit} />
      <TestimonialSection/>
      <ProjectGallery scrollToForm={scrollToLeadForm} />
      <FloorPlanAccordion />
      <Footer />

    </div>
  )
}

export default App
