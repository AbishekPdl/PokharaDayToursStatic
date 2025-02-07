import React, { useState, useEffect, useRef } from 'react';
import {motion} from 'motion/react';
import {fadeIn} from '../varient';
import { ChevronLeft, ChevronRight } from 'lucide-react'; // Icons for arrows
import popular1 from '/images/home/popular-1.jpg';
import popular2 from '/images/home/popular-2.jpg';
import popular3 from '/images/home/popular-3.jpg';

const popularDestinations = [
    { img: popular1, location: 'Italy', title: 'San Miguel' },
    { img: popular2, location: 'Dubai', title: 'Burj Khalifa' },
    { img: popular3, location: 'Japan', title: 'Kyoto Temple' }
];

export default function PopularCarousel() {
    const [currentX, setCurrentX] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const itemWidth = 300; // Approximate width of each slide
    const totalSlides = popularDestinations.length;
    const totalWidth = totalSlides * itemWidth;
    const carouselRef = useRef(null);

    useEffect(() => {
        if (!isPaused) {
            const interval = setInterval(() => {
                setCurrentX((prevX) => {
                    if (Math.abs(prevX) >= totalWidth) {
                        return 0; // Reset position when the last item is fully out
                    }
                    return prevX - 1; // Move slowly left
                });
            }, 30); // Moves 1px every 30ms (slow effect)
            return () => clearInterval(interval);
        }
    }, [isPaused]);

    const nextSlide = () => {
        setCurrentX((prevX) => {
            if (Math.abs(prevX) >= totalWidth) {
                return 0; // Reset when reaching the end
            }
            return prevX - itemWidth;
        });
    };

    const prevSlide = () => {
        setCurrentX((prevX) => {
            if (prevX >= 0) {
                return -totalWidth; // Loop back to the end
            }
            return prevX + itemWidth;
        });
    };

    return (
        <div 
            className="relative max-w-7xl mx-auto px-4 py-12 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Left Arrow */}
            <button 
                onClick={prevSlide} 
                className="absolute left-3 z-10 p-2 bg-white shadow-md rounded-full text-2xl hover:bg-gray-100 cursor-pointer"
            >
                <ChevronLeft size={24} />
            </button>

            <div className="relative flex items-center">
                <motion.div 
                variants={fadeIn("left", 0.3)}
                initial="hidden"
                whileInView={"show"}
                viewport={{once: true,amount: 0.7}}                
                className="w-full">
                    <div 
                        ref={carouselRef}
                        className="flex transition-transform duration-300 ease-in-out"
                        style={{ transform: `translateX(${currentX}px)` }}
                    >
                        {[...popularDestinations, ...popularDestinations].map((place, index) => (
                            <div key={index} className="lg:w-1/3 w-1/2 flex-shrink-0 px-2">
                                <div className="popular-card">
                                    <figure className="card-img">
                                        <img src={place.img} alt={place.title} loading="lazy" />
                                    </figure>
                                    <div className="card-content">
                                        <div className="card-rating">
                                            <ion-icon name="star"></ion-icon>
                                            <ion-icon name="star"></ion-icon>
                                            <ion-icon name="star"></ion-icon>
                                            <ion-icon name="star"></ion-icon>
                                            <ion-icon name="star"></ion-icon>
                                        </div>
                                        <p className="card-subtitle">
                                            <a href="/">{place.location}</a>
                                        </p>
                                        <h3 className="h3 card-title">
                                            <a href="/">{place.title}</a>
                                        </h3>
                                        <p className="card-text">
                                            Fusce hic augue velit wisi ips quibusdam pariatur, iusto.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Right Arrow */}
            <button 
                onClick={nextSlide} 
                className="absolute right-3 z-10 p-2 bg-white shadow-md rounded-full text-2xl hover:bg-gray-100 cursor-pointer"
            >
                <ChevronRight size={24} />
            </button>
        </div>
    );
}
