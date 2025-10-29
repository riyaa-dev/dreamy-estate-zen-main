import React from 'react';
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative h-[85vh] sm:h-screen flex items-center overflow-hidden pb-12 sm:pb-0">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70" />
        <img 
          src="/src/assets/hero-home.jpg" 
          alt="Luxury living room with modern interior design"
          className="w-full h-full object-cover object-center"
          style={{
            objectPosition: 'center 30%',
            filter: 'brightness(0.9)'
          }}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-white">
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6">
            Find Your Dream Home with Ease
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-6 sm:mb-8">
            Discover the perfect property that matches your lifestyle and budget. 
            We make finding your dream home simple and stress-free.
          </p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-lg p-1 flex flex-col sm:flex-row items-stretch max-w-2xl shadow-lg">
            <div className="flex-1 p-3 sm:p-2">
              <p className="text-xs text-gray-500 mb-1 sm:mb-0">Search by location, property, or landmark</p>
              <input 
                type="text" 
                className="w-full outline-none text-gray-800 placeholder-gray-400 text-sm sm:text-base" 
                placeholder="Enter an address, city, or ZIP code"
              />
            </div>
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 sm:px-6 py-3 sm:py-6 w-full sm:w-auto mt-2 sm:mt-0"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
              <span className="text-sm sm:text-base">Search</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
