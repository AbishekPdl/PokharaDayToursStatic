import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fadeIn } from "../varient";
import axios from "axios";
import { Link } from "react-router-dom";

const PopularCarousel = () => {
  // all state declarations together
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activities, setActivities] = useState([]);
  const carouselRef = useRef(null);

  // Data fetching effect
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8086/api/public/all-activities"
        );
        setActivities(response.data);
      } catch (err) {
        setError("Error fetching activities");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  console.log(activities);

  // Auto-slide effect
  useEffect(() => {
    if (isPaused || isDragging || activities.length === 0) return;

    const interval = setInterval(() => {
      if (!isDragging) {
        setCurrentIndex((prev) => (prev + 1) % activities.length);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isDragging, isPaused, activities.length]);

  // Event handlers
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
    if (isAnimating || activities.length === 0) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % activities.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating || activities.length === 0) return;
    setIsAnimating(true);
    setCurrentIndex(
      (prev) => (prev - 1 + activities.length) % activities.length
    );
    setTimeout(() => setIsAnimating(false), 500);
  };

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
          viewport={{ once: true, amount: 0.7 }}
          className="w-full"
        >
          <div
            ref={carouselRef}
            className="overflow-hidden px-2"
            onMouseDown={handleDragStart}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onMouseMove={handleDragMove}
          >
            {loading ? (
              <div className="flex flex-col items-center justify-center h-64 w-full gap-5">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                <p className="ml-3 text-gray-600 font-medium">Loading...</p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center h-64 w-full gap-5">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 "></div>
                <p className="text-red-500 bg-red-50 px-4 py-3 rounded-lg">
                  {error}, Activities Not Found
                </p>
              </div>
            ) : (
              <div
                className="flex transition-all duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentIndex * (100 / 3)}%)`,
                }}
              >
                {activities.map((act, id) => (
                  <div
                    key={id}
                    className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 p-4 transform transition-all duration-500"
                  >
                    <div
                      className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 
                                  overflow-hidden relative hover:-translate-y-2"
                    >
                      {/* Image Container */}
                      <div className="relative aspect-w-16 aspect-h-12 overflow-hidden">
                        <img
                          src={`http://localhost:8086${act.activitiesImageUrl}`}
                          alt={act.activitiesImageUrl}
                          className="w-full h-56 object-cover transform group-hover:scale-110 
                                  transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        {/* Overlay */}
                        <div
                          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 
                                      opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        />

                        {/* Price Tag */}
                        <div
                          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full
                                      shadow-lg transform translate-x-8 opacity-0 group-hover:translate-x-0 
                                      group-hover:opacity-100 transition-all duration-500"
                        >
                          <span className="font-bold text-blue-600">
                            Rs. {act.activitiesPrice.toFixed(2)}
                          </span>
                          <span className="text-sm text-gray-600">
                            {" "}
                            / {act.activitiesDuration} days
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        {/* Location & Rating */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium">
                            {act.activitiesDestination}
                          </span>
                          <div className="flex gap-1 text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <span key={i}>★</span>
                            ))}
                          </div>
                        </div>

                        {/* Title */}
                        <h3
                          className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 
                                    transition-colors duration-300"
                        >
                          {act.activitiesTitle}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {act.activitiesTitleDescription}
                        </p>

                        {/* Action Button */}
                        <Link to={`/all-activities/${act.activitiesId}`}>
                          <button
                            className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium
                                            group-hover:bg-blue-600 group-hover:text-white transition-all duration-300
                                            transform group-hover:scale-105"
                          >
                            Explore Activities
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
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
        {!loading &&
          !error &&
          activities.map((_, idx) => (
            <button
              key={idx}
              className={`w-2 h-2 rounded-full transition-all duration-300 
                      ${
                        currentIndex % activities.length === idx
                          ? "w-6 bg-blue-600"
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
              onClick={() => setCurrentIndex(idx)}
            />
          ))}
      </div>
    </div>
  );
};

export default PopularCarousel;
