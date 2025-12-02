
import Logo from '@/assets/images/baaike-2024-1.png'
import Image from 'next/image';
import { FaBicycle } from 'react-icons/fa';
import { RxHamburgerMenu } from 'react-icons/rx';


export const NavBar = () => { 

  return (
   <div className='fixed h-[10vh] z-[100] w-full transition-all duration-200 '>
    <div className='flex items-center h-full justify-between w-[95%] sm:w-[90%] xl:w-[80%] mx-auto'>
      {/*Logo */}
      <div className='flex items-center space-x-2'>
      <Image src={Logo} className='h-[30px] w-full' alt='logo'/>
      </div>
        {/*Nav Links */}
       
        <nav className='lg:flex items-center space-x-14 hidden'>

              <a href=""  className='font-medium text-white'>
                <span className='hover:text-yellow-300'>About</span>
              </a>
              <a href=""  className='font-medium text-white'>
                <span className='hover:text-yellow-300'>About</span>
              </a>
              <a href=""  className='font-medium text-white'>
                <span className='hover:text-yellow-300'>About</span>
              </a>
              <a href=""  className='font-medium text-white'>
                <span className='hover:text-yellow-300'>About</span>
              </a>
        </nav>
       
        {/*Setup a ride */}
        <div className='flex items-center space-x-4'>
          {/*setup button */}
          <button className='relative flex items-center cursor-pointer text-white bg-[#2121b8]  rounded-full px-3 py-4'>
            
              <FaBicycle className='w-5 h-5 mr-2'/>
              <p className='font-bold text-xs sm:text-base cursor-pointer'>Marca uma volta</p>
          </button>
          {/*burguer menu */}
          <RxHamburgerMenu size={30} className='sm:w-8 sm:h-8 w-6 cursor-pointer text-white lg:hidden'/>
        </div>
    </div>
   </div>
  );
}

