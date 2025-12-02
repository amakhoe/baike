"use client"
import { motion } from "framer-motion";
import { GiLightningBow } from "react-icons/gi";
import { GiShield } from "react-icons/gi";
import { FaTree } from "react-icons/fa";
import { RxHome } from "react-icons/rx";

export default function SolarFeatures() {
  const features = [
    {
      icon: < GiLightningBow className="w-10 h-10" />, 
      title: "Impacto Ambiental Real",
      desc: "Cada bicicleta representa quilos de plástico retirados do ambiente marinho, reduzindo a poluição e preservando a biodiversidade..",
    },
    {
      icon: <GiShield  className="w-10 h-10" />, 
      title: "Responsabilidade Social",
      desc: "Trabalhamos com comunidades locais, educação ambiental e consciência ecológica.",
    },
    {
      icon: <RxHome className="w-10 h-10" />, 
      title: "Inovação e Qualidade",
      desc: "A nossa tecnologia de moldagem e reciclagem garante bicicletas resistentes, leves e adaptadas ao uso urbano e recreativo..",
    },
    {
      icon: <FaTree className="w-10 h-10" />, 
      title: "Mobilidade Sustentável",
      desc: "Oferecemos uma alternativa limpa, moderna e alinhada com os objetivos globais de desenvolvimento sustentável.",
    },
  ];

  return (
    <section className="w-full py-24 bg-white text-center">
      <h2 className="text-2xl md:text-4xl font-semibold text-gray-800 mb-16">
       Facilitamos a Sua Transição para um <span className="font-black text-black">Futuro Mais Verde</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-6xl mx-auto px-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              className="mb-4 text-gray-700"
            >
              {feature.icon}
            </motion.div>

            <h3 className="text-sm lg:text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-gray-400 font-medium text-[12px] lg:text-[15px] w-auto">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
