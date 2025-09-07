'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-md z-50"
    >
      <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Portfolio
        </h1>
        <div className="space-x-6 font-medium">
          <Link href="#about" className="hover:text-blue-600 transition">
            Про мене
          </Link>
          <Link href="#projects" className="hover:text-blue-600 transition">
            Проєкти
          </Link>
          <Link href="#contact" className="hover:text-blue-600 transition">
            Контакти
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
