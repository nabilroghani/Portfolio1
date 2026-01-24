import React from 'react';
import { FaGithub, FaTwitter } from "react-icons/fa";

const Team = () => {
  const members = [
    {
      name: "Nabil Ahmad",
      role: "Lead Developer",
      img: "https://via.placeholder.com/150", // Apni image lagayein
    },
    {
      name: "Zaid Khan",
      role: "UI/UX Designer",
      img: "https://via.placeholder.com/150",
    }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our <span className="text-blue-600">Team</span></h2>
        <p className="text-gray-600 mb-12">The talented people behind these amazing projects.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
              <img src={member.img} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-blue-100 group-hover:scale-105 transition-transform" />
              <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
              <p className="text-blue-500 font-medium mb-4">{member.role}</p>
              <div className="flex justify-center gap-4 text-gray-400">
                <a href="#" className="hover:text-black"><FaGithub /></a>
                <a href="#" className="hover:text-blue-400"><FaTwitter /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;