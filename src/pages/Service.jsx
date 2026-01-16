import React from 'react';
import { FaCode, FaPaintBrush, FaMobile, FaSearch, FaLaptop, FaShieldAlt, FaChartLine, FaCloud } from 'react-icons/fa';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { Link } from 'react-router';

const Service = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      
      {/* Page Title */}
      <div className="py-12 bg-linear-to-r from-green-600 to-blue-600 text-center">
        <h1 className="text-4xl font-bold text-white">My Services</h1>
        <p className="text-green-100 mt-2">Professional Solutions for Your Business</p>
      </div>

      {/* All Services Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          What I Offer
        </h2>
        
        <div className="flex flex-wrap justify-center gap-8">
          {/* Service 1 */}
          <div className="bg-white rounded-xl shadow-lg p-8 w-80">
            <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
              <FaCode className="text-blue-600 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Web Development</h3>
            <p className="text-gray-600 mb-6">Custom websites with modern technologies.</p>
            <div className="flex items-center text-blue-600 font-medium">
              <span>Learn More</span>
              <span className="ml-2">→</span>
            </div>
          </div>

          {/* Service 2 */}
          <div className="bg-white rounded-xl shadow-lg p-8 w-80">
            <div className="bg-purple-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
              <FaPaintBrush className="text-purple-600 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">UI/UX Design</h3>
            <p className="text-gray-600 mb-6">Beautiful and user-friendly designs.</p>
            <div className="flex items-center text-purple-600 font-medium">
              <span>Learn More</span>
              <span className="ml-2">→</span>
            </div>
          </div>

          {/* Service 3 */}
          <div className="bg-white rounded-xl shadow-lg p-8 w-80">
            <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
              <FaMobile className="text-green-600 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Mobile Apps</h3>
            <p className="text-gray-600 mb-6">iOS & Android applications.</p>
            <div className="flex items-center text-green-600 font-medium">
              <span>Learn More</span>
              <span className="ml-2">→</span>
            </div>
          </div>

          {/* Service 4 */}
          <div className="bg-white rounded-xl shadow-lg p-8 w-80">
            <div className="bg-yellow-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
              <FaSearch className="text-yellow-600 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">SEO Optimization</h3>
            <p className="text-gray-600 mb-6">Improve search engine ranking.</p>
            <div className="flex items-center text-yellow-600 font-medium">
              <span>Learn More</span>
              <span className="ml-2">→</span>
            </div>
          </div>

          {/* Service 5 */}
          <div className="bg-white rounded-xl shadow-lg p-8 w-80">
            <div className="bg-red-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
              <FaLaptop className="text-red-600 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">E-commerce</h3>
            <p className="text-gray-600 mb-6">Online store development.</p>
            <div className="flex items-center text-red-600 font-medium">
              <span>Learn More</span>
              <span className="ml-2">→</span>
            </div>
          </div>

          {/* Service 6 */}
          <div className="bg-white rounded-xl shadow-lg p-8 w-80">
            <div className="bg-indigo-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
              <FaCloud className="text-indigo-600 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Cloud Solutions</h3>
            <p className="text-gray-600 mb-6">Cloud hosting and deployment.</p>
            <div className="flex items-center text-indigo-600 font-medium">
              <span>Learn More</span>
              <span className="ml-2">→</span>
            </div>
          </div>
        </div>
      </div>

      {/* Client Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            What Clients Say
          </h2>
          
          <div className="flex flex-wrap justify-center gap-8">
            {/* Client 1 */}
            <div className="bg-gray-50 rounded-xl p-8 w-96">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mr-4">
                  JS
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">John Smith</h4>
                  <p className="text-gray-600 text-sm">CEO, TechCorp</p>
                </div>
              </div>
              <div className="flex text-yellow-500 mb-4">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <div className="flex">
                <FaQuoteLeft className="text-gray-300 text-xl mr-3" />
                <p className="text-gray-700 italic">
                  "Excellent web development service. Professional and on-time delivery."
                </p>
              </div>
            </div>

            {/* Client 2 */}
            <div className="bg-gray-50 rounded-xl p-8 w-96">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold mr-4">
                  SJ
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Sarah Johnson</h4>
                  <p className="text-gray-600 text-sm">Manager, DesignStudio</p>
                </div>
              </div>
              <div className="flex text-yellow-500 mb-4">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <div className="flex">
                <FaQuoteLeft className="text-gray-300 text-xl mr-3" />
                <p className="text-gray-700 italic">
                  "Great UI/UX design work. Improved our user engagement by 60%."
                </p>
              </div>
            </div>

            {/* Client 3 */}
            <div className="bg-gray-50 rounded-xl p-8 w-96">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mr-4">
                  MB
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Michael Brown</h4>
                  <p className="text-gray-600 text-sm">Director, EduSoft</p>
                </div>
              </div>
              <div className="flex text-yellow-500 mb-4">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <div className="flex">
                <FaQuoteLeft className="text-gray-300 text-xl mr-3" />
                <p className="text-gray-700 italic">
                  "Mobile app development was perfect. Highly recommended!"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-linear-to-r from-blue-600 to-green-600 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">
          Ready to Work Together?
        </h2>
        <Link to={`/contact`} className="bg-white text-blue-600 px-10 py-3 rounded-lg font-bold text-lg hover:bg-gray-100">
          Get Free Consultation
        </Link>
      </div>
    </div>
  );
};

export default Service;