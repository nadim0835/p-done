import React from 'react';
import { Link } from 'react-router';

const Home = () => {
  return (
    <div className="min-h-screen md:mt-16 mt-10 bg-gray-50">
      
      {/* Hero Section - Introduction */}
      <section id="home" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center">
            
            {/* Left Side - Text */}
            <div className="md:w-1/2 mb-12 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Hi, I'm <span className="text-blue-600">Nadim Islam</span>
              </h1>
              <h2 className="text-2xl text-gray-600 mb-6">
                Professional Web Developer & UI/UX Designer
              </h2>
              <p className="text-gray-700 mb-8 text-lg">
                Welcome to my portfolio! I create amazing digital experiences with clean code and modern design. 
                With 3+ years of experience in web development.
              </p>
              <div className="flex space-x-4">
                <Link to={`/portfolio`} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700">
                  View My Work
                </Link>
                <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-blue-50">
                  Download CV
                </button>
              </div>
            </div>

            <div className="md:w-1/2 flex justify-center">
            
               <img className="w-64 h-64 md:w-80 md:h-80 bg-linear-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center"  src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=600&fit=crop&crop=face" alt="mainimg" />
            
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Mission & Vision
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <div className="bg-blue-50 p-8 rounded-xl border border-blue-100">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">My Mission</h3>
              <p className="text-gray-700">
                To deliver high-quality web solutions that help businesses grow and succeed in the digital world.
                I focus on clean code, user-friendly design, and timely delivery.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-green-50 p-8 rounded-xl border border-green-100">
              <div className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">👁️</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">My Vision</h3>
              <p className="text-gray-700">
                To become a leading developer known for innovative solutions and exceptional client satisfaction.
                I aim to build long-term relationships based on trust and quality work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            My Services
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Service 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 text-2xl">
                💻
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Web Development</h3>
              <p className="text-gray-600">
                Custom websites and web applications using modern technologies.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
              <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4 text-2xl">
                🎨
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">UI/UX Design</h3>
              <p className="text-gray-600">
                Beautiful and user-friendly interface designs for websites and apps.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4 text-2xl">
                📱
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Mobile Apps</h3>
              <p className="text-gray-600">
                Cross-platform mobile applications for iOS and Android.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
              <div className="w-14 h-14 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center mb-4 text-2xl">
                🔍
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">SEO Optimization</h3>
              <p className="text-gray-600">
                Improve your website ranking on search engines like Google.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Feedback Section */}
      <section className="py-16 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Client Feedback
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Testimonial 1 */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4">
                  JS
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">John Smith</h4>
                  <div className="flex text-yellow-500">
                    ★ ★ ★ ★ ★
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Excellent work! Delivered on time with great quality. Will definitely work again."
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4">
                  SJ
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Sarah Johnson</h4>
                  <div className="flex text-yellow-500">
                    ★ ★ ★ ★ ★
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Professional and creative. Highly recommended! Exceeded my expectations."
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                  MB
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Michael Brown</h4>
                  <div className="flex text-yellow-500">
                    ★ ★ ★ ★ ☆
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Great communication and outstanding results. Very satisfied with the project."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Let's work together to create something amazing. Contact me today!
          </p>
          <Link to={`/contact`} className="bg-white text-blue-600 px-10 py-3 rounded-lg font-bold text-lg hover:bg-gray-100">
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;