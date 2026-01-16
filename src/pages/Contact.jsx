import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane, FaUser, FaComment } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      
      {/* Page Title Section */}
      <div className="py-12 bg-gradient-to-r from-green-600 to-blue-600 text-center">
        <h1 className="text-4xl font-bold text-white">Contact Me</h1>
        <p className="text-green-100 mt-2">Get in touch for your next project</p>
      </div>

      {/* Main Contact Section */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Side - Your Contact Information */}
          <div className="lg:w-2/5">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Contact Information</h2>
            
            <div className="space-y-8">
              {/* Name */}
              <div className="flex items-start">
                <div className="bg-blue-100 p-4 rounded-lg mr-4">
                  <FaUser className="text-blue-600 text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">Full Name</h3>
                  <p className="text-gray-600">Nadim Islam</p>
                  <p className="text-gray-500 text-sm mt-1">Web Developer & Designer</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start">
                <div className="bg-green-100 p-4 rounded-lg mr-4">
                  <FaPhone className="text-green-600 text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">Phone Number</h3>
                  <p className="text-gray-600">+880162548197</p>
                  <p className="text-gray-500 text-sm mt-1">Available: 10 AM - 8 PM (BST)</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start">
                <div className="bg-purple-100 p-4 rounded-lg mr-4">
                  <FaEnvelope className="text-purple-600 text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">Email Address</h3>
                  <p className="text-gray-600">nadim0835@gmail.com</p>
                  <p className="text-gray-500 text-sm mt-1">Response within 12 hours</p>
                </div>
              </div>

              {/* Address - Bangladesh */}
              <div className="flex items-start">
                <div className="bg-red-100 p-4 rounded-lg mr-4">
                  <FaMapMarkerAlt className="text-red-600 text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">Location</h3>
                  <p className="text-gray-600">Dhaka, Bangladesh</p>
                  <p className="text-gray-600">Bangladeshi Web Developer</p>
                  <p className="text-gray-500 text-sm mt-1">Available for remote work worldwide</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start">
                <div className="bg-yellow-100 p-4 rounded-lg mr-4">
                  <FaClock className="text-yellow-600 text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">Working Hours</h3>
                  <p className="text-gray-600">Saturday - Thursday: 10:00 AM - 8:00 PM</p>
                  <p className="text-gray-600">Friday: 2:00 PM - 8:00 PM</p>
                  <p className="text-gray-500 text-sm mt-1">Bangladesh Standard Time (BST)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="lg:w-3/5">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Send Message</h2>
              
              <form className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="flex items-center text-gray-700 mb-2">
                    <FaUser className="mr-2 text-blue-600" />
                    Your Name
                  </label>
                  <input 
                    type="text" 
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label className="flex items-center text-gray-700 mb-2">
                    <FaEnvelope className="mr-2 text-green-600" />
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label className="flex items-center text-gray-700 mb-2">
                    <FaPhone className="mr-2 text-purple-600" />
                    Phone Number
                  </label>
                  <input 
                    type="tel" 
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label className="flex items-center text-gray-700 mb-2">
                    <FaComment className="mr-2 text-yellow-600" />
                    Your Message
                  </label>
                  <textarea 
                    rows="4"
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  type="button"
                  className="w-full bg-green-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-700 flex items-center justify-center"
                >
                  <FaPaperPlane className="mr-3" />
                  Send Message to Nadim
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Google MAP API Section - Bangladesh Location */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">My Location in Bangladesh</h2>
          
          <div className="bg-white rounded-xl shadow-lg p-1">
            {/* Bangladesh Map */}
            <div className="w-full h-96">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.8371030555004!2d90.40665931543183!3d23.788809184570395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c70c15ea1de1%3A0x97856381e88fb311!2sDhanmondi%2C%20Dhaka%201205!5e0!3m2!1sen!2sbd!4v1645781234567!5m2!1sen!2sbd"
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                allowFullScreen="" 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map - Dhaka, Bangladesh"
              ></iframe>
            </div>
            
            <div className="p-6 bg-gray-50">
              <div className="flex items-center justify-center">
              
                <div className="text-center">
                  <p className="text-gray-700 font-medium">Nadim Islam - Web Developer</p>
                  <p className="text-gray-600">Dhaka, Bangladesh</p>
                  <p className="text-gray-500 text-sm mt-1">Phone: +880162548197 | Email: nadim0835@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;