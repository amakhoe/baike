"use client";

import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { RiTiktokFill } from "react-icons/ri";
import { PiXLogoBold } from "react-icons/pi";

export default function FollowSection() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Animated Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif tracking-wide text-black mb-16"
        >
          Follow Baaike
        </motion.h2>

        {/* Social Icons */}
        <div className="flex items-center gap-14 md:gap-20 text-black text-3xl">
          <a href="#"><FaInstagram className="hover:opacity-60 transition" /></a>
          <a href="#"><FaFacebookF className="hover:opacity-60 transition" /></a>
          <a href="#"><PiXLogoBold className="hover:opacity-60 transition" /></a>
          <a href="#"><FaLinkedinIn className="hover:opacity-60 transition" /></a>
          <a href="#"><FaYoutube className="hover:opacity-60 transition" /></a>
          <a href="#"><RiTiktokFill className="hover:opacity-60 transition" /></a>
        </div>

      </div>
    </section>
  );
}
