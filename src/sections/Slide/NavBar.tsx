// Navbar.jsx
"use client"
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/assets/images/baaike-2024-1.png'
const navItems = ['Home', 'Produtos', 'Serviços', 'Contato'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuVariants = {
    open: {
      opacity: 1,
      height: 'auto',
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    },
    closed: {
      opacity: 0,
      height: 0,
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    },
  };

  return (
    <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
     className="bg-white text-white p-4 shadow-l relative fixed">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
       <Image src={Logo} alt="/" className='w-[70px] h-full'/>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-4">
          {navItems.map(item => (
            <motion.a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-black transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Mobile Button */}
        <button 
          className="md:hidden" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Ícone de Hamburger animado (opcional, mas recomendado) */}
          <svg className="w-6 h-6 text-cowboy-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
        </button>
      </div>

      {/* Mobile Menu (Animado) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="md:hidden text-cowboy-dark mt-4 overflow-hidden"
          >
            <div className="flex flex-col space-y-2">
              {navItems.map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="block px-3 py-2 text-base font-medium hover:bg-gray-700 rounded-md">
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}