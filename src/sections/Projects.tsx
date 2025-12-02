"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import S1 from '@/assets/images/1763577419986.jpg'
import S2 from '@/assets/images/1763577974766.jpg'
import S3 from '@/assets/images/1763577420009.jpg'
import S4 from '@/assets/images/1763577974766.jpg'
const vehicles = [
  {
    id: 1,
    model: 'Model 3',
    category: 'Sport Sedan',
    promotion: '1.99% APR Ending December 4',
    image: S1,
  },
  {
    id: 2,
    model: 'Model Y',
    category: 'Midsize SUV',
    promotion: '1.99% APR Ending December 4',
    image: S2,
  },
  {
    id: 3,
    model: 'Model S',
    category: 'Luxury Sedan',
    promotion: '0% APR Available',
     image: S3,
  },
  {
    id: 4,
    model: 'Model X',
    category: 'Premium SUV',
    promotion: 'Special Financing Available',
    image: S4,
  },
];

export default function TeslaStyleSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      },
    },
    exit: (direction) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      },
    }),
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % vehicles.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + vehicles.length) % vehicles.length);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full">
        {/* Slider Container */}
        <div className="relative h-[500px] sm:h-[600px] lg:h-[700px] overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0"
            >
              {/* Background Image */}
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={vehicles[currentIndex].image}
                  alt={vehicles[currentIndex].model}
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 lg:p-12 max-w-7xl mx-auto w-full">
                {/* Top Section - Category */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="flex justify-between items-start"
                >
                  <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg">
                    <p className="text-white text-sm sm:text-base font-medium">
                      {vehicles[currentIndex].category}
                    </p>
                  </div>
                </motion.div>

                {/* Bottom Section - Model Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="space-y-3"
                >
                  {/* Model Name */}
                  <div>
                    <h2 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-2">
                      {vehicles[currentIndex].model}
                    </h2>
                    <p className="text-white/90 text-base sm:text-lg lg:text-xl">
                      {vehicles[currentIndex].promotion}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 flex justify-between pointer-events-none z-20">
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevSlide}
              className="pointer-events-auto w-12 h-12 sm:w-14 sm:h-14 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-lg"
              aria-label="Previous vehicle"
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextSlide}
              className="pointer-events-auto w-12 h-12 sm:w-14 sm:h-14 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-lg"
              aria-label="Next vehicle"
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
            </motion.button>
          </div>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {vehicles.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="relative group"
              aria-label={`Go to vehicle ${index + 1}`}
            >
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-gray-900 scale-125'
                    : 'bg-gray-400 hover:bg-gray-600'
                }`}
              />
              {index === currentIndex && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-0 -m-1.5 border-2 border-gray-900 rounded-full"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Vehicle Names Below */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          {vehicles.map((vehicle, index) => (
            <motion.button
              key={vehicle.id}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              whileHover={{ y: -2 }}
              className={`text-center py-3 rounded-lg transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <p className="font-semibold text-sm sm:text-base">{vehicle.model}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}