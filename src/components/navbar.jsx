import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 md:p-8 flex justify-between items-center bg-stone-100 ">
      <div className="flex items-center space-x-2">
        <span className="font-bold text-lg">LAVKUSH</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600 text-sm font-semibold tracking-wider">Fresher</span>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:block">
        <ul className="flex space-x-6 text-sm font-medium">
          <li><a href="/about" className="hover:text-blue-600">ABOUT ME</a></li>
          <li><a href="/resume" className="hover:text-blue-600">RESUME</a></li>
          <li><a href="/projects" className="hover:text-blue-600">PROJECTS</a></li>
          <li><a href="/contact" className="hover:text-blue-600">CONTACT</a></li>
        </ul>
      </nav>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center">
        <button onClick={toggleMenu} className="text-gray-800 focus:outline-none">
          {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <nav className={`fixed inset-y-0 right-0 w-64 bg-white z-40 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end p-4">
          <button onClick={toggleMenu} className="text-gray-800 focus:outline-none">
            <FaTimes size={24} />
          </button>
        </div>
        <ul className="flex flex-col space-y-4 text-center text-lg font-medium mt-8">
          <li><a href="/about" className="block py-2 hover:bg-gray-200" onClick={toggleMenu}>ABOUT ME</a></li>
          <li><a href="/resume" className="block py-2 hover:bg-gray-200" onClick={toggleMenu}>RESUME</a></li>
          <li><a href="/projects" className="block py-2 hover:bg-gray-200" onClick={toggleMenu}>PROJECTS</a></li>
          <li><a href="/contact" className="block py-2 hover:bg-gray-200" onClick={toggleMenu}>CONTACT</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
