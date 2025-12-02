"use client"
import T1 from '@/assets/images/WhatsApp Image 2025-10-09 at 9.40.32 AM.jpeg'
import Image from 'next/image';


export const Banner = () => { 

  
   return (
          <div>
              <div className="relative z-10 lg:mt-auto">
                      <h2 className="text-pretty flex flex-col items-center text-center gap-5 lg:!text-left lg:!items-start text-[40px] lg:text-[66px] lg:tracking-tight lg:max-w-[16ch] !text-balance text-h1 leading-none">
                          <span className="transition-[opacity,transform] duration-[.6s,.9s] ease-cubic-bezier opacity-100 translate-y-0 eyebrow mb-0 opacity-80 text-sm">Desenhado em mocambique</span>
                          <span className="transition-[opacity,transform] duration-[.6s,.9s] ease-cubic-bezier opacity-100 translate-y-0">Montado em Mocambique</span>
                      </h2>
              </div>
              <div>
              <div className="block select-none transition-[opacity,transform] duration-[.6s,.9s] ease-cubic-bezier opacity-100 translate-y-0 absolute inset-0 w-full h-full object-cover !transition-none opacity-100 transform-none">
                  <Image alt='' src={T1} className="block w-full h-full object-cover pointer-events-none"/>
              </div>
              </div>
              </div>
          
  );
}


