import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaMapMarkerAlt, FaBriefcase, FaLaptopCode, FaServer, FaPaintBrush, FaMobile, FaStar, FaArrowRight } from 'react-icons/fa';


const About = () => {
  return (
    <div className="min-h-screen md:pt-16 pt-10 bg-gray-50">
      
      {/* Page Title */}
      <div className="py-12 bg-linear-to-r from-blue-600 to-purple-600 text-center">
        <h1 className="text-4xl font-bold text-white">About Me</h1>
        <p className="text-blue-100 mt-2">My Journey, Skills & Experience</p>
      </div>

      {/* Personal Bio */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Left - Image */}
          <div className="md:w-2/5">
            <div className="relative">
              <div className="w-64 h-64 bg-linear-to-r from-blue-400 to-purple-500 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <div className="w-full h-full bg-linear-to-r from-blue-300 to-purple-400 flex items-center justify-center">
                   <img className="w-64 h-64 md:w-80 md:h-80 bg-linear-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center"  src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=600&fit=crop&crop=face" alt="mainimg" />
            
                </div>
              </div>
             
            </div>
          </div>

          {/* Right - Bio */}
          <div className="md:w-3/5">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">My Biography</h2>
            
            <div className="space-y-4 text-gray-700 mb-8">
              <p className="flex items-start">
                <FaUser className="text-blue-600 mt-1 mr-3 shrink-0" />
                Hello! I'm <span className="font-bold text-blue-600">Nadim Islam</span>, a professional web developer with 3+ years of experience.
              </p>
              
              <p className="flex items-start">
                <FaBriefcase className="text-green-600 mt-1 mr-3 shrink-0" />
                I started my journey in 2022 and have worked with many clients worldwide.
              </p>
              
              <p className="flex items-start">
                <FaLaptopCode className="text-purple-600 mt-1 mr-3 shrink-0" />
                I believe in writing clean code and creating user-friendly websites. I always deliver projects on time.
              </p>
            </div>

            {/* Personal Info */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center bg-blue-50 px-4 py-3 rounded-lg">
                <FaUser className="text-blue-600 mr-3" />
                <div>
                  <p className="font-bold text-gray-800">Nadim Islam</p>
                  <p className="text-gray-600 text-sm">Full Name</p>
                </div>
              </div>
              
              <div className="flex items-center bg-green-50 px-4 py-3 rounded-lg">
                <FaEnvelope className="text-green-600 mr-3" />
                <div>
                  <p className="font-bold text-gray-800">nadim0835@gmail.com</p>
                  <p className="text-gray-600 text-sm">Email</p>
                </div>
              </div>
              
              <div className="flex items-center bg-purple-50 px-4 py-3 rounded-lg">
                <FaMapMarkerAlt className="text-purple-600 mr-3" />
                <div>
                  <p className="font-bold text-gray-800">Dhaka, Bangladesh</p>
                  <p className="text-gray-600 text-sm">Location</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clients Section */}
      <div className="bg-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            My Clients
          </h2>
          
          <div className="flex flex-col md:flex-row gap-8">
            
            {/* Client 1 */}
            <div className="flex-1 bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4">
                  TC
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">TechCorp Inc.</h4>
                  <p className="text-gray-600 text-sm">Since 2022</p>
                </div>
              </div>
              <div className="flex text-yellow-500 mb-3">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className="text-gray-700">
                Worked on their e-commerce platform. Increased sales by 40%.
              </p>
            </div>

            {/* Client 2 */}
            <div className="flex-1 bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                  DS
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">DesignStudio</h4>
                  <p className="text-gray-600 text-sm">Since 2023</p>
                </div>
              </div>
              <div className="flex text-yellow-500 mb-3">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className="text-gray-700">
                Built their portfolio website and admin dashboard.
              </p>
            </div>

            {/* Client 3 */}
            <div className="flex-1 bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4">
                  ES
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">EduSoft Ltd.</h4>
                  <p className="text-gray-600 text-sm">Since 2023</p>
                </div>
              </div>
              <div className="flex text-yellow-500 mb-3">
                <FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className="text-gray-700">
                Developed their learning management system for students.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            My Skills
          </h2>
          
          <div className="flex flex-col md:flex-row flex-wrap gap-8 justify-center">
            
            {/* Skill 1 */}
            <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md w-full md:w-56">
              <div className="bg-blue-100 text-blue-600 p-4 rounded-lg mb-4">
                <FaLaptopCode size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Frontend</h3>
              <p className="text-gray-600 text-center mb-4">
                HTML, CSS, JavaScript, React
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full w-4/5"></div>
              </div>
            </div>

            {/* Skill 2 */}
            <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md w-full md:w-56">
              <div className="bg-green-100 text-green-600 p-4 rounded-lg mb-4">
                <FaServer size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Backend</h3>
              <p className="text-gray-600 text-center mb-4">
                Node.js, Express, MongoDB
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full w-3/5"></div>
              </div>
            </div>

            {/* Skill 3 */}
            <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md w-full md:w-56">
              <div className="bg-purple-100 text-purple-600 p-4 rounded-lg mb-4">
                <FaPaintBrush size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">UI/UX Design</h3>
              <p className="text-gray-600 text-center mb-4">
                Figma, Adobe XD, Photoshop
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full w-4/5"></div>
              </div>
            </div>

            {/* Skill 4 */}
            <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md w-full md:w-56">
              <div className="bg-yellow-100 text-yellow-600 p-4 rounded-lg mb-4">
                <FaMobile size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Mobile</h3>
              <p className="text-gray-600 text-center mb-4">
                React Native, Flutter
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-600 h-2 rounded-full w-3/5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-12 bg-linear-to-r from-blue-600 to-purple-600 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">
          Want to Work Together?
        </h2>
        <Link to="/contact" className="inline-flex items-center bg-white text-blue-600 px-10 py-3 rounded-lg font-bold text-lg hover:bg-gray-100">
          Contact Me <FaArrowRight className="ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default About;