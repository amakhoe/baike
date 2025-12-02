// components/HandmadeSection.jsx
import Image from 'next/image';
import H1 from "@/assets/images/1763577974766.jpg"
const HandmadeSection = () => {
  return (
    // Outer container with the light beige background
    // Custom color defined in tailwind.config.js or directly as hex
    <section className="bg-[#fefcf8] py-20"> 
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left Content Column */}
        <div className="lg:w-1/2 text-left pr-0 lg:pr-16 mb-10 lg:mb-0">
          <p className="text-sm tracking-widest text-gray-600 mb-2 font-medium">
            HANDMADE IN MOZAMBIQUE
          </p>
          <h2 className="text-6xl font-serif text-gray-800 leading-tight mb-8">
            Feito devagar, <br /> com intenção
          </h2>
          <p className="text-lg text-gray-700 mb-10 max-w-md">
            Em cada ponto, uma pausa. Em cada dobra, uma intenção. <br />
            O processo é tão importante quanto o resultado — <br />
            e aqui mostramos-lhe o que torna cada peça única.
          </p>
          <button className="border border-gray-400 text-gray-800 px-8 py-4 text-base tracking-wider hover:bg-gray-100 transition duration-300">
            CONHECER O PROCESSO
          </button>
        </div>

        {/* Right Image Column */}
        <div className="lg:w-1/2 relative w-full h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-lg">
          <Image
            src={H1} // Path to your image in the public folder
            alt="Close-up of hands sewing a 'Urahisi Handmade in Mozambique' label onto fabric"
            layout="fill"
            objectFit="cover"
            quality={90}
            priority // High priority as it's a main visual
          />
        </div>
      </div>
    </section>
  );
};

export default HandmadeSection;