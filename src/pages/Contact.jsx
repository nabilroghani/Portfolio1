import React from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 bg-gray-50 p-10 rounded-3xl shadow-xl">
        
        {/* Left Side: Info */}
        <div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Get in <span className="text-blue-600">Touch</span></h2>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Have a project in mind or just want to say hi? Feel free to reach out. 
            I'm always open to discussing new projects and creative ideas.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-4 rounded-full text-blue-600"><FaEnvelope /></div>
              <div>
                <p className="text-sm text-gray-500">Email Me</p>
                <p className="font-bold text-gray-800">nabil@example.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-4 rounded-full text-green-600"><FaPhoneAlt /></div>
              <div>
                <p className="text-sm text-gray-500">Call Me</p>
                <p className="font-bold text-gray-800">+92 300 1234567</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-red-100 p-4 rounded-full text-red-600"><FaMapMarkerAlt /></div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-bold text-gray-800">Islamabad, Pakistan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <form className="bg-white p-8 rounded-2xl shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="text" placeholder="Your Name" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500" />
            <input type="email" placeholder="Your Email" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500" />
          </div>
          <input type="text" placeholder="Subject" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500" />
          <textarea rows="5" placeholder="Your Message" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"></textarea>
          <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-all shadow-lg active:scale-95">
            Send Message
          </button>
        </form>

      </div>
    </div>
  );
};

export default Contact;