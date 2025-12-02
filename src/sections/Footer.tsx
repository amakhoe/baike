"use client";
import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import Logo from "@/assets/images/logo.png"
export const Footer = () => {
  return (
    <div className="bg-[#191919] text-gray-300 px-8 py-16">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-10 max-w-7xl mx-auto">
        {/* Explore */}
        <div>
          <h4 className="text-white font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li ><Link href="/classic"><span>Classic</span></Link></li>
            <li><Link href="/cruiser"><span>Cruiser</span></Link></li>
            <li><Link href="/cruiser-st"><span>Cruiser ST</span></Link></li>
            <li><Link href="/cross"><span>Cross</span></Link></li>
            <li><Link href="/cross-st"><span>Cross ST</span></Link></li>
            <li><Link href="/circular"><span>Circular</span></Link></li>
            <li><Link href="/accessories"><span>Accessories & parts</span></Link></li>
            <li><Link href="/test-ride"><span>Book a test ride</span></Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li  className="hover:border-b border-white"><Link href="/care"><span>Care</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/theft-insurance"><span>Theft Insurance</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/payments"><span>Payment methods</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/leasing"><span>Leasing</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/warranty"><span>Warranty</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/business"><span>Business</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/students"><span>Students</span></Link></li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h4 className="text-white font-semibold mb-4">About us</h4>
          <ul className="space-y-2 text-sm">
            <li  className="hover:border-b border-white"><Link href="/reviews"><span>Reviews</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/press"><span>Press</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/blog"><span>Blog</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/stores"><span>Stores</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/careers"><span>Careers</span></Link></li>
            <li  className="hover:border-b border-white"><Link href="/affiliate"><span>Affiliate Program</span></Link></li>
          </ul>
        </div>

      

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-semibold mb-4">Stay in the loop</h4>
          <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
            <input
              placeholder="Enter your email"
              className="bg-transparent border-b border-gray-500 focus:border-white text-sm pb-2 focus:outline-none"
            />
            <button type="submit" className="self-start text-white text-sm border px-3 py-1 rounded-full hover:bg-white hover:text-black transition">
              Subscribe
            </button>
            <p className="text-xs text-gray-500 max-w-xs">
              By signing up, I agree with the data protection policy.
            </p>
          </form>
          <div className="flex space-x-4 mt-4 text-xl cursor-pointer">
            <span><FaFacebook className="text-white/40" height={50} width={30}/></span>
            <span><FaLinkedin className="text-white/40" height={50} width={30}/></span>
            <span><FaInstagram className="text-white/40" height={50} width={30}/></span>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="w-full mx-auto mt-16 border-t border-white pt-8 flex flex-col md:flex-row justify-between text-sm text-gray-500">
        <div>
         <Image src={Logo} alt="/"/>
        </div>
        <div className="flex space-x-6 mt-6 md:mt-0">
          <Link href="/terms"><span>Terms of use</span></Link>
          <Link href="/privacy"><span>Data protection policy</span></Link>
          <span>© 2025 Baaike</span>
        </div>
      </div>
    </div>
  );
}
