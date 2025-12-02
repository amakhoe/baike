// components/WhyCowboySection.jsx

import { FaBatteryFull, FaGlobe, FaShieldVirus } from "react-icons/fa";
import { GiHouse } from "react-icons/gi";

// Component for a single feature card
const FeatureCard = ({ icon, title, description }) => (
  <div className="flex-shrink-0 w-80 h-72 p-6 rounded-xl bg-neutral-900 text-white shadow-xl relative transition duration-300 hover:shadow-2xl hover:bg-neutral-800">
    <div className="text-3xl mb-4 text-gray-400">
      {/* Icon placeholder - Use a library like react-icons in a real app */}
      <span role="img" aria-label="Icon">{icon}</span> 
    </div>
    
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    
    <p className="text-sm text-gray-400">{description}</p>
    
    {/* The white circle with a plus sign */}
    <button className="absolute bottom-6 right-6 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-xl font-light hover:scale-105 transition">
      +
    </button>
  </div>
);

const WhyCowboySection = () => {
  const features = [
    {
      icon: <GiHouse/>
      ,
      title: '200+ service locations',
      description: 'Expert repairs nearby. Or right at your door.',
    },
    {
      icon: <FaGlobe/>,
      title: 'Pioneering theft detection',
      description: 'Outsmart thieves with GPS tracking & theft alerts.',
    },
    {
      icon: <FaShieldVirus/>,
      title: 'Safety? It’s magic.',
      description: 'Crash detection, predictive alerts, and live ride sharing.',
    },
    {
      icon: <FaBatteryFull/>, // Example of an extra card to demonstrate scrolling
      title: 'Unrivaled Battery Life',
      description: 'Go the distance with our long-range, removable battery.',
    },
  ];

  return (
    // Outer container with the dark background color
    <section className="bg-black py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto text-white">
        
        {/* Header Text */}
        <p className="text-sm text-gray-400 mb-2">Why Cowboy?</p>
        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-medium mb-12">
          We've got your back
        </h2>
        
        {/* Feature Cards Container (Horizontal Scrolling) */}
        <div className="relative">
          <div 
            className="flex space-x-6 pb-4 overflow-x-scroll scrollbar-hide" 
            style={{ scrollbarWidth: 'none' }} // Hide scrollbar for Firefox
          >
            {features.map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>

          {/* Slider Controls (Absolute positioned to the bottom right) */}
          <div className="absolute right-0 -bottom-8 flex space-x-2 mt-4">
            {/* The actual implementation would require JS to handle the scroll action */}
            <button className="w-10 h-10 rounded-full border border-gray-700 text-white flex items-center justify-center hover:bg-neutral-900 transition">
              &lt;
            </button>
            <button className="w-10 h-10 rounded-full border border-gray-700 text-white flex items-center justify-center hover:bg-neutral-900 transition">
              &gt;
            </button>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default WhyCowboySection;