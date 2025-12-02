// components/SolarSolutions.js
import Praia from '@/assets/images/praia.jpg'
import Lixo from '@/assets/images/naja-bertolt-jensen-BJUoZu0mpt0-unsplash.jpg'
import Link from 'next/link';
import Image from 'next/image';
import { GoArrowUpRight } from "react-icons/go";
const SolarSolutions = () => {
  return (
    <section className="py-12 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* --- Header Section --- */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-12 space-y-4 lg:space-y-0 lg:space-x-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-800 leading-tight lg:w-1/2">
           Eco-Baaike Personalizadas para Atender <span className='font-semibold'> à Sua Visão</span> 
          </h1>
          <p className="text-[12px] lg:text-[15px] font-semibold text-gray-600 lg:w-1/2">
           A nossa linha inovadora de bicicletas sustentáveis — produzidas a partir de plástico recolhido nas praias — é desenvolvida para responder às necessidades específicas da sua comunidade, empresa ou iniciativa ambiental
          </p>
        </div>

        {/* --- Cards Grid Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Residential Card */}
          <Card 
            title="Residential Installations"
            description="Make your home eco-friendly and save on energy bills with our residential solar panels."
            imageUrl={Lixo} // Replace with your image path
            linkUrl="/residential"
          />

          {/* Commercial Card */}
          <Card 
            title="Commercial Installations"
            description="Boost your business's sustainability and cut costs with our solutions."
            imageUrl={Praia} // Replace with your image path
            linkUrl="/commercial"
          />
     

        </div>
      </div>
    </section>
  );
};

// Reusable Card Component
const Card = ({ title, description, imageUrl, linkUrl }) => {
  return (
    <Link href={linkUrl} legacyBehavior>
      {/* group class is essential for group-hover effects */}
      <a className="relative overflow-hidden rounded-xl shadow-lg cursor-pointer h-56 lg:h-96 group">
        
        {/* 1. Background Image */}
        <Image
          src={imageUrl}
          alt={title}
          layout="fill"
          objectFit="cover"
          className="transition-transform duration-500 ease-in-out group-hover:scale-105" // Hover Zoom Effect
        />

        {/* 2. Dark Overlay for Contrast (optional: add a gradient for style) */}
        <div className="absolute inset-0  bg-opacity-40 transition-opacity duration-300 group-hover:bg-opacity-50"></div>

        {/* 3. Content: Title, Description, and Arrow Icon */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
          <h2 className="text-sm lg:text-lg font-semibold mb-2">
            {title} 
          </h2>
          <p className="text-sm lg:text-lg mb-8 max-w-sm">
            {description}
          </p>
          
          {/* Arrow Icon */}
          <span className="absolute top-6 right-6 p-2 rounded-full border text-gray-800 transition-colors duration-300 bg-white group-hover:text-black">
              <GoArrowUpRight  className="h-6 w-6"/>
            
          </span>
        </div>
      </a>
    </Link>
  );
};

export default SolarSolutions; 