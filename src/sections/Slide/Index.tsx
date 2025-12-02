"use client"

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const VehicleCard = ({ title, subtitle, videoUrl, delay }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showDetails, setShowDetails] = useState(false);
  const videoRef = useRef(null);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      className="relative group h-full rounded-3xl overflow-hidden shadow-2xl"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-70"></div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: delay + 0.3 }}
          className="text-white"
        >
          <h3 className="text-5xl md:text-6xl lg:text-7xl font-black leading-none mb-2 drop-shadow-lg">
            {title}
          </h3>
          <h4 className="text-5xl md:text-6xl lg:text-7xl font-black leading-none drop-shadow-lg">
            {subtitle}
          </h4>
        </motion.div>

        {/* Bottom Controls */}
        <div className="flex items-center justify-between">
          {/* Left Side - Buttons */}
          <div className="flex flex-col gap-4">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: delay + 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300"
            >
              Learn More
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: delay + 0.6 }}
              onClick={() => setShowDetails(!showDetails)}
              className="text-white text-sm underline underline-offset-4 hover:text-gray-300 transition-colors text-left"
            >
              Video Details
            </motion.button>
          </div>

          {/* Right Side - Play/Pause Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: delay + 0.7 }}
            onClick={togglePlay}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300"
          >
            {isPlaying ? (
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </motion.button>
        </div>
      </div>

      {/* Video Details Overlay */}
      {showDetails && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/90 flex items-center justify-center p-8 z-20"
          onClick={() => setShowDetails(false)}
        >
          <div className="text-white text-center">
            <h4 className="text-2xl font-bold mb-4">{title} {subtitle}</h4>
            <p className="text-gray-300 mb-4">Video showcasing our latest vehicle collection</p>
            <button className="text-sm underline">Close</button>
          </div>
        </motion.div>
      )}

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-500 pointer-events-none"></div>
    </motion.div>
  );
};

export default function VehicleCategoriesSection() {
  const categories = [
    {
      title: 'TRUCKS',
      subtitle: '& VANS',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    },
    {
      title: 'ELECTRIC',
      subtitle: '& HYBRID',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    },
    {
      title: 'SUVS',
      subtitle: '& CARS',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    },
  ];

  return (
    <section className="w-full bg-gray-100 py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 h-auto md:h-[calc(100vh-8rem)] lg:h-[750px]">
          {categories.map((category, index) => (
            <VehicleCard
              key={index}
              title={category.title}
              subtitle={category.subtitle}
              videoUrl={category.videoUrl}
              delay={index * 0.2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}