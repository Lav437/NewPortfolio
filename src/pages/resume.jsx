import React from 'react'
import ResumePDF from '../assets/RESUME_LAV.pdf';

const Resume = () => {
    return (
        <section id="resume" className="p-4 md:p-8 bg-[#E7DCCF] min-h-screen flex justify-center items-start">
            <div className="max-w-4xl w-full p-4 md:p-8 mt-12">

                {/* Header */}
                <div className="flex flex-row items-center justify-center space-x-2 md:space-x-4 mb-8 md:mb-12">
                    <div className="bg-blue-600 h-1 md:h-[4px] w-4 md:w-6"></div>
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Resume
                    </h2>
                </div>


                {/* Experience header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-0">Experience</h2>
                    <a href={ResumePDF} download>
                        <button className="bg-blue-600 text-sm md:text-base text-white p-2 md:p-2 rounded-full w-full md:w-40 font-semibold h-10 
      hover:bg-[#DCCFC2] hover:border-2 hover:border-blue-600 hover:text-black transition duration-300 ease-in-out">
                            DOWNLOAD CV
                        </button>
                    </a>
                </div>

                {/* Experience items */}
                {[1].map((item) => (
                    <div key={item} className="bg-white shadow-lg p-4 md:p-8 mb-6 md:mb-10 ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                            <div className="space-y-2">
                                <p className="text-blue-600 font-bold">2025 (JUNE - AUGUST)</p>
                                <h3 className="text-xl md:text-xl font-semibold">Data Science</h3>
                                <p className="text-gray-600">Eazily Done</p>
                                <p className="text-gray-600">Remote</p>
                            </div>
                            <div className="text-gray-700 mt-2 md:mt-0">
                                <p className="text-sm md:text-base">Worked on Data Science projects involving data preprocessing, visualization, and predictive modeling. Gained hands-on experience with GANs for synthetic data generation and language models for text understanding.</p>
                                <p className="mt-2 md:mt-4 text-sm md:text-base">This experience strengthened my skills in machine learning and applying AI techniques to solve real-world problems.</p>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Education Header */}
                <h2 className="text-2xl md:text-3xl font-bold mt-8 md:mt-12 mb-6 md:mb-12">Education</h2>

                {/* Education items */}
                {[
                    { year: "2022 – Present", school: "IIT TIRUPATI", degree: "Bachelor of Technology", field: "Computer Science and Engineering", descr: "I am currently pursuing a Bachelor of Technology (B.Tech) in Computer Science and Engineering at IIT Tirupati. My academic journey is helping me build a strong foundation in programming, algorithms, operating systems, and emerging technologies, while also enhancing my problem-solving and research skills" },
                    { year: "2021 – 2022", school: "DAKSHANA FOUNDATION", degree: "JEE Preparation", field: "Pune, Maharashtra", descr: "Completed one year of intensive JEE Advanced preparation at Dakshana Foundation, focusing on Mathematics, Physics, and Chemistry with a disciplined and competitive learning environment." },
                    { year: "2020 – 2021", school: "JNV BUNDI", degree: " Senior Secondary", field: "Bundi, Rajasthan", descr: "Completed Senior Secondary education at JNV Bundi with a strong academic foundation and focus on science and mathematics." },
                    { year: "2019 – 2020", school: "JNV CHATRA", degree: "Secondary", field: "Chatra, Jharkhand", descr: "Completed Secondary education at JNV Chatra, building a strong academic base and developing discipline through a structured learning environment." },

                ].map((edu, idx) => (
                    <div key={idx} className="bg-white shadow-lg p-4 md:p-8 mb-6 md:mb-10 ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                            <div className="space-y-2">
                                <p className="text-blue-600 font-bold">{edu.year}</p>
                                <h3 className="text-xl md:text-xl font-semibold">{edu.school}</h3>
                                <p className="text-gray-600">{edu.degree}</p>
                                <p className="text-gray-600">{edu.field}</p>
                            </div>
                            <div className="text-gray-700 mt-2 md:mt-0">
                                <p className="text-sm md:text-base">{edu.descr}</p>
                                {/* <p className="mt-2 md:mt-4 text-sm md:text-base">I’m a great place for you to tell a story and let your users know a little more about you.</p> */}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Professional Skills & Languages */}
                <div className="bg-white shadow-lg p-4 md:p-8 mb-6 md:mb-10 ">
                    <div className="space-y-6">
                        {/* Skills */}
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold mb-4">Professional skillset</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-6">
                                {["Full-Stack Web Development (React, Node.js)", "Data Structures & Optimization", "Object-Oriented Programming (C++)", "Teamwork & Collaboration"].map((skill, i) => (
                                    <div key={i} className="flex items-center text-sm md:text-base">
                                        <span className="inline-block w-3 h-3 bg-blue-500 mr-2"></span>
                                        <p>{skill}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <hr className="border-t border-gray-200" />
                        {/* Languages */}
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold mb-4">Languages</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-6">
                                <div className="flex items-center text-sm md:text-base">
                                    <span className="inline-block w-3 h-3 bg-blue-500 mr-2"></span>
                                    <p>English <span className="text-gray-500">(native)</span></p>
                                </div>
                                <div className="flex items-center text-sm md:text-base">
                                    <span className="inline-block w-3 h-3 bg-blue-500 mr-2"></span>
                                    <p>Hindi <span className="text-gray-500">(proficient)</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Resume
