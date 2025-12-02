// components/SolarFAQ.js
'use client'; 

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// Sample data for the FAQs
const faqData = [
  {
    question: "O que é a Baaike?",
    answer: "A Baaike é uma startup que transforma plástico recolhido nas praias e zonas costeiras em bicicletas ecológicas, promovendo mobilidade sustentável e combate à poluição marinha."
  },
  {
    question: "Como as bicicletas são produzidas?",
    answer: "O processo envolve a recolha de plástico nas praias, triagem, reciclagem e moldagem do material em componentes de alta resistência. As bicicletas são projetadas por engenheiros e designers para garantir leveza, durabilidade e conforto.."
  },
  {
    question: "Que tipo de plástico é utilizado?",
    answer: "Utilizamos principalmente plásticos como PET, HDPE e PP — materiais comuns encontrados nas praias — que passam por processos de limpeza e reciclagem avançados antes de serem usados na produção."
  },
  {
    question: "As bicicletas são realmente resistentes?",
    answer: "Sim. Apesar de serem feitas com material reciclado, as bicicletas Baaike são projetadas com padrões de qualidade rigorosos e passam por testes de resistência, estabilidade e conforto, garantindo desempenho equivalente às bicicletas tradicionais.."
  },
  {
    question: "Qual é o impacto ambiental de uma bicicleta Baaike?",
    answer: "Cada bicicleta representa quilos de plástico removidos do oceano e das praias, contribuindo para a preservação da vida marinha, redução de microplásticos e promoção de hábitos sustentáveis."
  },
  {
    question: "A Baaike trabalha com comunidades locais?",
    answer: "Sim. Parte do nosso modelo é envolver comunidades costeiras no processo de recolha do plástico, promovendo emprego, educação ambiental e impacto social positivo."
  },
  {
    question: "As bicicletas são 100% feitas de plástico reciclado?",
    answer: "Alguns componentes, como correntes, travões e rolamentos, utilizam materiais metálicos ou compostos por razões de segurança e desempenho. Já a estrutura e grande parte dos elementos externos são produzidos com plástico reciclado."
  },
  {
    question: "A Baaike aceita voluntários ou doações?",
    answer: "Sim, trabalhamos com voluntários em campanhas de limpeza costeira e aceitamos apoios de organizações e empresas que desejam impulsionar o impacto ambiental do projeto."
  },
];

// Component for a single FAQ item (Accordion)
const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Animation variants for the answer content
  const contentVariants = {
    open: { opacity: 1, height: "auto" },
    closed: { opacity: 0, height: 0 },
  };

  return (
    <motion.div
      initial={false}
      animate={{ 
        backgroundColor: isOpen ? "#ffffff" : "#ffffff", // Light gray when open
        borderRadius: 8
      }}
      transition={{ duration: 0.3 }}
      className="border-b border-gray-200"
    >
      {/* Question Header (The button that toggles the content) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left py-3 px-0 flex justify-between items-center transition duration-300"
      >
        <span className="text-[15px] font-bold text-gray-800">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }} // Rotate '+' icon 45 degrees to become 'x'
          transition={{ duration: 0.2 }}
          className={`text-2xl font-light text-gray-500`}
        >
          +
        </motion.div>
      </button>

      {/* Answer Content (Animated by Framer Motion) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={contentVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-[12px] text-gray-600 pr-8">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


const FAQ = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Main Grid Layout --- */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Left Column: Heading and Description (Col 1-2 on LG) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.5 }}
            className="lg:col-span-2"
          >
            <h2 className="text-2xl md:text-5xl font-light text-gray-900 mb-3">
              Baaike <span className='font-bold'>FAQs</span>
            </h2>
            <p className="text-[11px] lg:text-sm text-gray-500 mb-8 max-w-lg">
              Explore our comprehensive list of frequently asked questions about solar panels. Whether you're curious about their benefits, installation process, maintenance requirements, or financial incentives, find clear and informative answers here.
            </p>
            <Link href="/all-faqs" className="text-green-600 font-semibold flex items-center hover:text-green-700 transition mt-8">
              SEE ALL FAQS 
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </Link>
          </motion.div>

          {/* Right Column: Accordion Questions (Col 3-5 on LG) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.5 }}
            className="lg:col-span-3 mt-10 lg:mt-0"
          >
            <div className="border-t border-gray-200">
              {faqData.map((item, index) => (
                <AccordionItem 
                  key={index} 
                  question={item.question} 
                  answer={item.answer} 
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;