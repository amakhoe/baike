// components/ProductSolutions.js
'use client'; 

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

// Container variants for the staggered animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Small delay between each product
    },
  },
};

// Item variants for the individual product animation (fade up)
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const ProductCard = ({ title, description, imageUrl, linkUrl }) => (
  <motion.div variants={itemVariants} className="flex flex-col items-center text-center">
    
    {/* Product Image Container (Aspect Ratio & Height for consistency) */}
    <div className="relative w-full h-72 mb-4 bg-gray-100 rounded-lg overflow-hidden flex justify-center items-center">
      <Image
        src={imageUrl}
        alt={title}
        width={300} // Set fixed width/height for optimization/sizing
        height={300}
        objectFit="contain" // Ensures the product is fully visible
      />
    </div>

    {/* Product Text Content */}
    <h3 className="text-xl font-bold text-gray-900 mt-2">{title}</h3>
    <p className="text-gray-700 text-sm mb-4">{description}</p>
    
    {/* CTA Link with Arrow Icon */}
    <Link href={linkUrl} className="text-green-600 font-semibold flex items-center hover:text-green-700 transition group">
      SEE MORE
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4 ml-1 transform transition-transform duration-300 group-hover:translate-x-1"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </Link>
  </motion.div>
);

const ProductSolutions = () => {
  const products = [
    {
      title: "Solar Panels",
      description: "Power your home with the sun.",
      imageUrl: "/images/solar_panels.png", 
      linkUrl: "/products/panels"
    },
    {
      title: "Batteries",
      description: "Secure your energy independence.",
      imageUrl: "/images/batteries.png",
      linkUrl: "/products/batteries"
    },
    {
      title: "EV Chargers",
      description: "Plug in to energy savings.",
      imageUrl: "/images/ev_chargers.png",
      linkUrl: "/products/ev"
    },
    {
      title: "Smart Panel",
      description: "Never waste a watt.",
      imageUrl: "/images/smart_panel.png", 
      linkUrl: "/products/smart"
    },
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header and Description */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Solutions for Every Need & Budget
          </h2>
          <p className="text-lg text-gray-600">
            Whether you're looking for state-of-the-art technology or budget-friendly options, our products and financing options ensure that you can confidently make the switch to solar.
          </p>
        </div>

        {/* --- Products Grid with Framer Motion --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible" 
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10"
        >
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductSolutions;