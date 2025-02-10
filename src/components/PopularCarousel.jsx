
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fadeIn } from '../varient';

// Replace these with your actual image imports
import popular1 from '/images/home/sarang.jpg';
import popular2 from '/images/home/pumdi.jpg';
import popular3 from '/images/home/boating.jpg';

const popularDestinations = [
    { 
        img: popular1, 
        location: 'Italy', 
        title: 'San Miguel',
        description: 'Fusce hic augue velit wisi ips quibusdam pariatur, iusto.'
    },
    { 
        img: popular2, 
        location: 'Dubai', 
        title: 'Burj Khalifa',
        description: 'Fusce hic augue velit wisi ips quibusdam pariatur, iusto.'
    },
    { 
        img: popular3, 
        location: 'Japan', 
        title: 'Kyoto Temple',
        description: 'Fusce hic augue velit wisi ips quibusdam pariatur, iusto.'
    }
];

const PopularCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef(null);

  const handleDragStart = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % (popularDestinations.length));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => 
      (prev - 1 + popularDestinations.length * 2) % (popularDestinations.length )
    );
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        if (!isDragging) nextSlide();
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isDragging, isPaused]);


return (
    <div 
      className="relative max-w-7xl mx-auto px-4 py-16 overflow-hidden bg-gradient-to-b from-gray-50 to-white rounded-2xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >


      {/* Navigation Buttons */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-4 bg-white/90 shadow-lg 
                   rounded-full hover:bg-white transition-all duration-300 hover:scale-110
                   hover:shadow-xl active:scale-95 group"
        disabled={isAnimating}
      >
        <ChevronLeft className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
      </button>

      <div className="relative">
        <motion.div 
          variants={fadeIn("left", 0.3)}
          initial="hidden"
          whileInView={"show"}
          viewport={{once: true, amount: 0.7}}
          className="w-full"
        >
          <div 
            ref={carouselRef}
            className="overflow-hidden px-2"
            onMouseDown={handleDragStart}
  
          >
            <div 
              className="flex transition-all duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / 3)}%)`,
              }}
            >
              {[...popularDestinations, ...popularDestinations].map((place, index) => (
                <div 
                  key={index}
                  className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 p-4 transform transition-all duration-500"
                >
                  <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 
                                overflow-hidden relative hover:-translate-y-2">
                    {/* Image Container */}
                    <div className="relative aspect-w-16 aspect-h-12 overflow-hidden">
                      <img 
                        src={place.img} 
                        alt={place.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 
                                 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 
                                    opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>
                      
                      {/* Price Tag */}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full
                                    shadow-lg transform translate-x-8 opacity-0 group-hover:translate-x-0 
                                    group-hover:opacity-100 transition-all duration-500">
                        <span className="font-bold text-blue-600">{place.price}</span>
                        <span className="text-sm text-gray-600"> / {place.duration}</span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      {/* Location & Rating */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium">
                          {place.location}
                        </span>
                        <div className="flex gap-1 text-yellow-400">
                            <ion-icon name="star"></ion-icon>
                            <ion-icon name="star"></ion-icon>
                            <ion-icon name="star"></ion-icon>
                            <ion-icon name="star"></ion-icon>
                            <ion-icon name="star"></ion-icon>
            
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 
                                   transition-colors duration-300">
                        {place.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {place.description}
                      </p>
                      
                      {/* Action Button */}
                      <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium
                                       group-hover:bg-blue-600 group-hover:text-white transition-all duration-300
                                       transform group-hover:scale-105">
                        Explore Activities
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-4 bg-white/90 shadow-lg 
                   rounded-full hover:bg-white transition-all duration-300 hover:scale-110
                   hover:shadow-xl active:scale-95 group"
        disabled={isAnimating}
      >
        <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
      </button>

      {/* Dots Navigation */}
      <div className="flex justify-center mt-8 gap-2">
        {popularDestinations.map((_, idx) => (
          <button
            key={idx}
            className={`w-2 h-2 rounded-full transition-all duration-300 
                       ${currentIndex % popularDestinations.length === idx 
                         ? 'w-6 bg-blue-600' 
                         : 'bg-gray-300 hover:bg-gray-400'}`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
    </div>
  );

};

export default PopularCarousel;