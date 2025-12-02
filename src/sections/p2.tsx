import T1 from '@/assets/images/WhatsApp Image 2025-10-09 at 9.40.32 AM.jpeg'
import Image from 'next/image';
export const BP2 = () => { 

  
   return (   
    <div className="h-66 overflow-hidden  md:h-96 relative w-full">       
            <Image src={T1} className="absolute block max-w-full h-auto -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt=""/>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black group-hover:from-black/50 group-hover:via-black/50 group-hover:to-black/50"></div>
             <div className='absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'>
              <h1 className="text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-center tracking-wide mt-2 title">
                Take Control of your Energy Today</h1>
                <p className='text-white mx-auto mt-2'>
                  Choosing to go solar can be a big decision, and we’re here to make it easy. Fill out the form to get started and let us guide you to a brighter, more sustainable future.</p>
            </div>
    </div>
    

  );
}
