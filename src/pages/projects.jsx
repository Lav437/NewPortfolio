import React from 'react'
import pro1 from '../assets/pro1.png'
import pro2 from '../assets/pro2.png'
import pro3 from '../assets/pro3.png'

const Projects = () => {
  return (
    <section id="projects" className="p-4 md:p-8 bg-[#E7DCCF] min-h-screen flex justify-center items-start">
      <div className="max-w-4xl w-full p-4 md:p-8 mt-12">

        {/* Section header */}
        <div className="flex flex-row items-center justify-center space-x-2 md:space-x-4 mb-8 md:mb-12">
          <div className="bg-blue-600 h-1 md:h-1 w-4 md:w-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
        </div>

        <p className="text-sm md:text-base mb-8">A collection of my technical projects showcasing problem-solving, 
          algorithms, and real-world applications with clean design and efficient implementation.</p>

        {/* Project 1 */}
        <div className="bg-white shadow-lg p-4 md:p-8 mb-6 md:mb-10 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">

            <div className="flex flex-col space-y-2 md:space-y-4">
              <div className="flex items-center space-x-2 md:space-x-4">
                <div className="bg-blue-600 h-6 md:h-10 w-1 md:w-2"></div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-blue-600">VIDEO CHAT APP</h3>
                  <p className="text-sm md:text-lg font-normal text-gray-400">Full stack</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm md:text-base">
                A seamless platform for real-time video calls and instant messaging, making conversations more personal, interactive, and effortless—anytime, anywhere.
              </p>
            </div>

            <div className="flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
              <img src={pro1} alt="Project Image"
                className="w-full h-auto max-w-xs md:max-w-sm  shadow-md transform" />
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="bg-white shadow-lg p-4 md:p-8 mb-6 md:mb-10 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">

            <div className="flex flex-col space-y-2 md:space-y-4">
              <div className="flex items-center space-x-2 md:space-x-4">
                <div className="bg-blue-600 h-6 md:h-10 w-1 md:w-2"></div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-blue-600">SARAL SAMVIDHAN</h3>
                  <p className="text-sm md:text-lg font-normal text-gray-400">Full stack</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm md:text-base">
                Saral Samvidhan, aims to create a digital solution that transforms complex legal language into engaging content,
                 making constitutional rights accessible to citizens. 
              </p>
            </div>
            <div className="flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
              <img src={pro2} alt="Project Image"
                className="w-full h-auto max-w-xs md:max-w-sm  shadow-md transform" />
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg p-4 md:p-8 mb-6 md:mb-10 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">

            <div className="flex flex-col space-y-2 md:space-y-4">
              <div className="flex items-center space-x-2 md:space-x-4">
                <div className="bg-blue-600 h-6 md:h-10 w-1 md:w-2"></div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-blue-600">CPU SCHEDULING ALGO.</h3>
                  <p className="text-sm md:text-lg font-normal text-gray-400">C++</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm md:text-base">
                Implemented classic CPU scheduling algorithms (FCFS, SJF, Priority, Round Robin) to manage process execution efficiently. 
                Includes Gantt chart visualization to analyze process order, waiting time, and turnaround time. 
              </p>
            </div>
            <div className="flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
              <img src={pro3} alt="Project Image"
                className="w-full h-auto max-w-xs md:max-w-sm  shadow-md transform" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Projects
