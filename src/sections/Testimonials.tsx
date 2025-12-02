
import T1 from "@/assets/images/bg.jpg"
import T2 from "@/assets/images/roda_frente.jpeg"
import T3 from "@/assets/images/WhatsApp Image 2025-10-09 at 9.40.32 AM.jpeg"
import Image from "next/image";

const Gallery = () => {
  return (
 <div className="flex min-h-screen items-center justify-center">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-33">
      <div className="group relative items-center justify-center overflow-hidden cursor-pointer hover:shadow-xl hover:shadow-black/30 transition-shadow">
        <div className="h-full w-full">
          <Image src={T1} alt="/" className="h-full w-full object-cover group-hover:scale-125 transition-transform duration-700 ease-in-out mx-auto"/>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black group-hover:from-black/50 group-hover:via-black/50 group-hover:to-black/50"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center px-9 text-center translate-y-[60%] group-hover:translate-y-0 transition-all duration-500">
          <button className="bg-green-500 text-white px-3 py-3 rounded-lg">Commercial</button>
          <h1 className="text-3xl text-white font-bold">Energy Independence</h1>
          <p className="mx-auto mt-2 font-light text-white">Reduced energy costs and supported environmental goals by switching to solar, allowing more funds to go toward their mission.</p>
        </div>
      </div>
      {/**second Image */}
       <div className="group relative items-center justify-center overflow-hidden cursor-pointer hover:shadow-xl hover:shadow-black/30 transition-shadow">
        <div className="h-full w-full">
          <Image src={T2} alt="/" className="h-full w-full object-cover group-hover:scale-125 transition-transform duration-700 ease-in-out mx-auto"/>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black group-hover:from-black/50 group-hover:via-black/50 group-hover:to-black/50"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center px-9 text-center translate-y-[60%] group-hover:translate-y-0 transition-all duration-500">
          <button className="bg-green-500 text-white px-3 py-3 rounded-lg">Commercial</button>
          <h1 className="text-3xl text-white font-bold">Energy Independence</h1>
          <p className="mx-auto mt-2 font-light text-white">Reduced energy costs and supported environmental goals by switching to solar, allowing more funds to go toward their mission.</p>
        </div>
      </div>
       {/*third Image */}
       <div className="group relative items-center justify-center overflow-hidden cursor-pointer hover:shadow-xl hover:shadow-black/30 transition-shadow">
        <div className="h-full w-full">
          <Image src={T3} alt="/" className="h-full w-full object-cover group-hover:scale-125 transition-transform duration-700 ease-in-out mx-auto"/>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black group-hover:from-black/50 group-hover:via-black/50 group-hover:to-black/50"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center px-9 text-center translate-y-[60%] group-hover:translate-y-0 transition-all duration-500">
        <button className="bg-green-500 text-white px-3 py-3 rounded-lg">Commercial</button>
          <h1 className="text-3xl text-white font-bold">Energy Independence</h1>
          <p className="mx-auto mt-2 font-light text-white">Reduced energy costs and supported environmental goals by switching to solar, allowing more funds to go toward their mission.</p>
        </div>
      </div>
  </div>
 </div>
  )
}

export default Gallery;
