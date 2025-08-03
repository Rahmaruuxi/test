import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      image: "https://techterms.com/img/xl/laptop_586.png",
      title: "Premium MacBooks",
      subtitle: "Power & Elegance",
      description: "Experience the perfect blend of power and elegance.",
      buttonText: "Shop Now",
      buttonLink: "#shop",
      bgGradient: "from-blue-500/20 to-purple-500/20"
    },
    {
      id: 2,
      image: "https://www.pngplay.com/wp-content/uploads/8/Tablet-Transparent-PNG.png",
      title: "Modern Tablets",
      subtitle: "Portable Innovation",
      description: "Stay productive and entertained on the go.",
      buttonText: "Shop Now",
      buttonLink: "#shop",
      bgGradient: "from-green-500/20 to-blue-500/20"
    },
    {
      id: 3,
      image: "/src/assets/hijab.png",
      title: "Elegant Hijabs",
      subtitle: "Modest Beauty",
      description: "Discover our collection of beautiful hijabs.",
      buttonText: "Shop Now",
      buttonLink: "#shop",
      bgGradient: "from-purple-500/20 to-pink-500/20"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSlide]);

  return (
    <div className="relative w-full h-[400px] lg:h-[500px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full opacity-20 blur-3xl"></div>
          </div>

                                {/* Content */}
           <div className="relative z-10 h-full flex items-center">
             <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
                 {/* Left Side - Text Content */}
                 <div className="space-y-6">
                   {/* Badge */}
                   <div className="inline-block bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md transform hover:scale-105 transition-all duration-300">
                     New Arrival
                   </div>
                   
                   {/* Title */}
                   <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                     {slide.title}
                   </h1>
                   
                   {/* Subtitle */}
                   <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-blue-600 leading-tight">
                     {slide.subtitle}
                   </h2>
                   
                   {/* Description */}
                   <p className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed">
                     {slide.description}
                   </p>
                   
                   {/* Button */}
                   <button
                     onClick={() => scrollToSection(slide.buttonLink)}
                     className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold text-lg rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl border-0"
                   >
                     {slide.buttonText}
                     <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                   </button>
                 </div>
                 
                 {/* Right Side - Product Image */}
                 <div className="flex justify-center lg:justify-end items-center">
                   <div className="relative">
                     <img
                       src={slide.image}
                       alt={slide.title}
                       className="w-full max-w-md h-auto object-contain"
                     />
                   </div>
                 </div>
               </div>
             </div>
           </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-20"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-20"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Play/Pause Button */}
      <button
        onClick={togglePlayPause}
        className="absolute top-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-20"
      >
        {isPlaying ? <Pause className="w-4 h-4 md:w-5 md:h-5" /> : <Play className="w-4 h-4 md:w-5 md:h-5" />}
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
        <div
          className="h-full bg-white transition-all duration-1000 ease-linear"
          style={{
            width: `${((currentSlide + 1) / slides.length) * 100}%`
          }}
        />
      </div>
    </div>
  );
};

export default HeroCarousel; 