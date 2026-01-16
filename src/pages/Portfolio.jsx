import React from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarker, FaBirthdayCake, FaGlobe, FaGraduationCap, FaLaptopCode, FaTools, FaBriefcase } from 'react-icons/fa';
import { GiSkills } from 'react-icons/gi';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      
      {/* Page Title */}
      <div className="py-12 bg-linear-to-r from-blue-600 to-purple-600 text-center">
        <h1 className="text-4xl font-bold text-white">My Portfolio</h1>
        <p className="text-blue-100 mt-2">Complete Professional Profile</p>
      </div>

      {/* Personal Information */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
            <FaUser className="mr-3 text-blue-600" /> Personal Information
          </h2>
          
          <div className="flex flex-wrap gap-6">
            {/* Row 1 */}
            <div className="flex items-center bg-blue-50 p-4 rounded-lg">
              <FaUser className="text-blue-600 text-xl mr-3" />
              <div>
                <p className="font-bold text-gray-800">Nadim Islam</p>
                <p className="text-gray-600 text-sm">Full Name</p>
              </div>
            </div>
            
            <div className="flex items-center bg-green-50 p-4 rounded-lg">
              <FaEnvelope className="text-green-600 text-xl mr-3" />
              <div>
                <p className="font-bold text-gray-800">nadim0835@gamil.com</p>
                <p className="text-gray-600 text-sm">Email</p>
              </div>
            </div>
            
            <div className="flex items-center bg-purple-50 p-4 rounded-lg">
              <FaPhone className="text-purple-600 text-xl mr-3" />
              <div>
                <p className="font-bold text-gray-800">+880 162 254 8197</p>
                <p className="text-gray-600 text-sm">Phone</p>
              </div>
            </div>
            
            <div className="flex items-center bg-yellow-50 p-4 rounded-lg">
              <FaMapMarker className="text-yellow-600 text-xl mr-3" />
              <div>
                <p className="font-bold text-gray-800">Dhaka Bangladesh</p>
                <p className="text-gray-600 text-sm">Location</p>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
            <FaGraduationCap className="mr-3 text-blue-600" /> Education
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <FaGraduationCap className="text-blue-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Master in Computer Science</h3>
                <p className="text-gray-600">University of Technology (2020-2022)</p>
                <p className="text-gray-700 mt-1">GPA: 3.8/4.0</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <FaGraduationCap className="text-green-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Bachelor in IT</h3>
                <p className="text-gray-600">State University (2016-2020)</p>
                <p className="text-gray-700 mt-1">GPA: 3.6/4.0</p>
              </div>
            </div>
          </div>
        </div>

        {/* Special Skills */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
            <GiSkills className="mr-3 text-blue-600" /> Special Skills
          </h2>
          
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center bg-blue-50 px-4 py-2 rounded-full">
              <FaLaptopCode className="text-blue-600 mr-2" />
              <span className="font-medium">React JS</span>
            </div>
            
            <div className="flex items-center bg-green-50 px-4 py-2 rounded-full">
              <FaLaptopCode className="text-green-600 mr-2" />
              <span className="font-medium">Node.js</span>
            </div>
            
            <div className="flex items-center bg-purple-50 px-4 py-2 rounded-full">
              <FaTools className="text-purple-600 mr-2" />
              <span className="font-medium">MongoDB</span>
            </div>
            
            <div className="flex items-center bg-yellow-50 px-4 py-2 rounded-full">
              <FaTools className="text-yellow-600 mr-2" />
              <span className="font-medium">Tailwind CSS</span>
            </div>
            
            <div className="flex items-center bg-red-50 px-4 py-2 rounded-full">
              <FaTools className="text-red-600 mr-2" />
              <span className="font-medium">UI/UX Design</span>
            </div>
          </div>
        </div>

        {/* Training */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Training & Certifications</h2>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <span className="text-blue-600 font-bold">A</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Advanced React Development</h3>
                <p className="text-gray-600">Udemy - 2023</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <span className="text-green-600 font-bold">B</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">AWS Certified Developer</h3>
                <p className="text-gray-600">Amazon - 2022</p>
              </div>
            </div>
          </div>
        </div>

        {/* Work Experience */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
            <FaBriefcase className="mr-3 text-blue-600" /> Work Experience
          </h2>
          
          <div className="space-y-8">
            <div className="flex">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                1
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Senior Web Developer</h3>
                <p className="text-gray-600">TechCorp Inc. (2026-Present)</p>
                <p className="text-gray-700 mt-2">Led team of 5 developers. Built 20+ websites.</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="bg-green-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                2
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Frontend Developer</h3>
                <p className="text-gray-600">DesignStudio (2023-2024)</p>
                <p className="text-gray-700 mt-2">Created UI components. Improved website speed by 40%.</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                3
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Junior Developer</h3>
                <p className="text-gray-600">WebSolutions (2022-2023) </p>
                <p className="text-gray-700 mt-2">Built client websites. Learned professional workflow.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;