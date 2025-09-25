import React from 'react';
import { FaGithub, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import mypic1 from '../assets/mypic1.png';

const About = () => {




  return (
    <section id="about" className="relative flex flex-col md:flex-row min-h-screen mt-14 md:pt-0">
      {/* Background blocks */}
      <div className="bg-[#DCCFC2] w-full md:w-1/3 min-h-[40vh] md:min-h-screen"></div>
      <div className="bg-stone-100 w-full md:w-2/3 min-h-[60vh] md:min-h-screen"></div>

      {/* Card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md md:max-w-2xl shadow-xl bg-white flex flex-col md:flex-row ">
        {/* Left: Image + info */}
        <div className="bg-[#F2EAE2] p-4 md:p-8 flex flex-col items-center text-center   flex-shrink-0">
          <img
            src={mypic1}
            alt="Lavkush Kumar"
            className="rounded-full w-28 h-28 md:w-40 md:h-40 object-cover  shadow-md mb-4 md:mb-6"
          />
          <h2 className="text-lg md:text-xl font-bold">LAVKUSH KUMAR</h2>
          <div className="w-16 h-[2px] bg-blue-600 mx-auto my-2"></div>
          <p className="uppercase text-sm text-gray-600 font-medium">Fresher</p>

          {/* Social icons */}
          <div className="flex justify-center space-x-4 mt-4 md:mt-6">
            <a href="https://github.com/lav437" target="_blank" rel="noopener noreferrer">
              <FaGithub size={20} className="text-gray-700 hover:text-blue-600 cursor-pointer" />
            </a>
            <a href="https://twitter.com/LAVKUSH896941" target="_blank" rel="noopener noreferrer">
              <FaTwitter size={20} className="text-gray-700 hover:text-blue-600 cursor-pointer" />
            </a>
            <a href="https://linkedin.com/in/lavkush-kumar-39b804274/" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn size={20} className="text-gray-700 hover:text-blue-600 cursor-pointer" />
            </a>
            <a href="https://instagram.com/__lavkush_07/" target="_blank" rel="noopener noreferrer">
              <FaInstagram size={20} className="text-gray-700 hover:text-blue-600 cursor-pointer" />
            </a>
          </div>

        </div>

        {/* Right: Text */}
        <div className="p-6 md:p-12 w-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-7xl font-black mb-2 text-stone-700">Hello</h1>
          <p className="text-base md:text-xl mb-4 md:mb-6 text-stone-600">Passionate about modern web technologies.</p>
          <div className="flex flex-wrap justify-center md:justify-start space-x-2 md:space-x-4 mb-4 md:mb-6">
            <a
              href="/resume"
              className="px-4 py-2 md:px-6 md:py-2 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 text-sm md:text-base"
            >
              RESUME
            </a>
            <a
              href="/projects"
              className="px-4 py-2 md:px-6 md:py-2 rounded-full border border-gray-600 text-gray-800 font-semibold hover:bg-gray-100 text-sm md:text-base"
            >
              PROJECTS
            </a>
          </div>
          <p className="text-gray-700 text-sm md:text-base mb-2 md:mb-4">
            I am passionate web developer with a keen interest in building responsive and dynamic web applications. I love turning ideas into clean, functional code using modern technologies like React, Tailwind CSS, and Node.js. Always curious and eager to learn, I strive to create seamless user experiences and contribute to projects that make an impact.
          </p>

        </div>
      </div>


    </section>
  );
};

export default About;
