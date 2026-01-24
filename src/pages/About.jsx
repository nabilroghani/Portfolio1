import React from 'react';
import { FaGraduationCap, FaBriefcase, FaUserAlt } from "react-icons/fa";

const About = () => {
  const experiences = [
    {
      role: "MERN Stack Developer (Intern)",
      company: "Tech Solutions Inc.",
      duration: "2023 - Present",
      desc: "Working on building responsive UI and integrating REST APIs."
    },
    {
      role: "Freelance Web Developer",
      company: "Self-Employed",
      duration: "2022 - 2023",
      desc: "Delivered 10+ custom websites for local clients using React and Tailwind."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* --- Header Section --- */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">About <span className="text-blue-600">Me</span></h1>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed text-lg">
            I am a passionate developer who loves turning complex problems into simple, beautiful, and intuitive designs. 
            My goal is to build web applications that provide real value to users.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* --- Left Column: My Journey --- */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6 text-blue-600">
              <FaUserAlt className="text-2xl" />
              <h2 className="text-2xl font-bold text-gray-800">My Journey</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Mera safar web development mein tab shuru hua jab maine pehli baar HTML aur CSS se ek simple page banaya. 
              Dheere dheere maine JavaScript seekhi aur phir MERN stack (MongoDB, Express, React, Node.js) mein maharat hasil ki. 
              Mujhe naye tools aur frameworks seekhne ka bahut shauq hai.
            </p>
          </div>

          {/* --- Right Column: Education --- */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6 text-blue-600">
              <FaGraduationCap className="text-2xl" />
              <h2 className="text-2xl font-bold text-gray-800">Education</h2>
            </div>
            <div className="border-l-2 border-blue-100 pl-4 space-y-6">
              <div>
                <h4 className="font-bold text-gray-800">Bachelor in Computer Science</h4>
                <p className="text-sm text-gray-500">University Name | 2020 - 2024</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Full Stack Certification</h4>
                <p className="text-sm text-gray-500">Online Platform | 2022</p>
              </div>
            </div>
          </div>

        </div>

        {/* --- Work Experience (Timeline) --- */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-10 justify-center text-blue-600">
            <FaBriefcase className="text-2xl" />
            <h2 className="text-3xl font-bold text-gray-800">Work Experience</h2>
          </div>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all">
                <div className="md:w-1/4">
                  <span className="text-blue-600 font-bold">{exp.duration}</span>
                </div>
                <div className="md:w-3/4">
                  <h4 className="text-xl font-bold text-gray-800">{exp.role}</h4>
                  <p className="text-gray-500 font-medium mb-2">{exp.company}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;