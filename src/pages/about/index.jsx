import React from "react";

const About = () => (
  <div className="min-h-screen">
    {/* Hero Section */}
    <section className="relative bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 text-white py-20">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            About ShopZone
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
            Revolutionizing online shopping with cutting-edge technology and exceptional customer experience
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 min-w-[200px]">
              <div className="text-3xl font-bold mb-2">10K+</div>
              <div className="text-blue-100">Happy Customers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 min-w-[200px]">
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Products</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 min-w-[200px]">
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Our Story Section */}
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 2024, ShopZone emerged from a simple vision: to create the most seamless and enjoyable online shopping experience possible. What started as a small team of passionate developers has grown into a thriving e-commerce platform that serves thousands of customers worldwide.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We believe that shopping should be more than just a transaction—it should be an experience that brings joy and convenience to your daily life. That's why we've built ShopZone with cutting-edge technology, intuitive design, and customer satisfaction at the heart of everything we do.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-blue-600">
                <span className="text-2xl">✓</span>
                <span className="font-semibold">Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600">
                <span className="text-2xl">✓</span>
                <span className="font-semibold">Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600">
                <span className="text-2xl">✓</span>
                <span className="font-semibold">24/7 Support</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">🛍️</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Your Shopping Journey</h3>
                <p className="text-gray-600">From discovery to delivery, we're with you every step of the way</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full font-bold shadow-lg">
              Since 2024
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Our Values Section */}
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The principles that guide everything we do at ShopZone
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-3xl">💎</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Quality First</h3>
            <p className="text-gray-600 leading-relaxed">
              We never compromise on quality. Every product in our catalog is carefully curated to meet the highest standards of excellence.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-3xl">🚀</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Innovation</h3>
            <p className="text-gray-600 leading-relaxed">
              We constantly push the boundaries of technology to create the most advanced and user-friendly shopping experience possible.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-3xl">❤️</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Customer Love</h3>
            <p className="text-gray-600 leading-relaxed">
              Our customers are at the heart of everything we do. We're committed to exceeding your expectations at every touchpoint.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Team Section */}
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The passionate individuals behind ShopZone's success
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl text-white group-hover:scale-110 transition-transform duration-300">
              👨‍💻
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Rahma Mukhtar</h3>
            <p className="text-blue-600 font-semibold">CEO & Founder</p>
          </div>
          <div className="text-center group">
            <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl text-white group-hover:scale-110 transition-transform duration-300">
              👩‍💼
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Sarah Johnson</h3>
            <p className="text-blue-600 font-semibold">CTO</p>
          </div>
          <div className="text-center group">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl text-white group-hover:scale-110 transition-transform duration-300">
              👨‍🎨
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Mike Chen</h3>
            <p className="text-blue-600 font-semibold">Lead Designer</p>
          </div>
          <div className="text-center group">
            <div className="w-32 h-32 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl text-white group-hover:scale-110 transition-transform duration-300">
              👩‍🔬
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Emily Davis</h3>
            <p className="text-blue-600 font-semibold">Product Manager</p>
          </div>
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Start Shopping?</h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied customers who trust ShopZone for their online shopping needs
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="#shop" 
            onClick={(e) => {
              e.preventDefault();
              const shopSection = document.getElementById('shop');
              if (shopSection) {
                shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors duration-300 shadow-lg"
          >
            Explore Products
          </a>
          <a 
            href="/signin" 
            className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-colors duration-300"
          >
            Join ShopZone
          </a>
        </div>
      </div>
    </section>
  </div>
);

export default About; 