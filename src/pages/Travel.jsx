import React, {useState, useEffect} from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { fadeIn, containerVariants, itemVariants, blurVariants } from '../varient';
import PopularCarousel from '../components/PopularCarousel';
import PackagesComp from '../components/PackagesComp';


function Travel() {
    const { scrollYProgress } = useScroll();

    return (
        <>
            <main>
                <article>
                <motion.div 
                                style={{
                                    scaleX:scrollYProgress
                                }}
                                className="w-full h-2 bg-blue-600 mx-auto rounded-full  fixed top-0 left-0 "></motion.div>

                    {/* #HERO */}
                    <section className="hero relative before:w-full before:h-full before:absolute overflow-hidden before:bg-black/40" id="home">
                        <div className="container">
                            <motion.h2
                                className="h1 hero-title"
                                variants={fadeIn("up", 0.2)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                Discover the Wonders of Nepal
                            </motion.h2>

                            <motion.p
                                className="hero-text font-tertiary  tracking-[1px]"
                                variants={fadeIn("up", 0.4)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                From the soaring peaks of the Himalayas to the tranquil shores of Phewa Lake, Nepal offers a tapestry of breathtaking landscapes and rich cultural heritage. Discover ancient temples, vibrant festivals, and warm hospitality on your unforgettable journey.
                            </motion.p>

                            <div className="btn-group mb-3">
                                <motion.button
                                    className="btn btn-primary "
                                    variants={fadeIn("up", 0.6)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    Learn more
                                </motion.button>
                                <motion.button
                                    className="btn btn-secondary"
                                    variants={fadeIn("up", 0.8)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    Book now
                                </motion.button>
                            </div>
                        </div>
                    </section>

                    {/* - #TOUR SEARCH */}
                    <section className="tour-search ">
                        <div className="container ">
                            <motion.form
                                action=""
                                className="tour-search-form"
                                variants={fadeIn("up", 0.2)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                <div className="input-wrapper">
                                    <label htmlFor="destination" className="input-label">Search Destination*</label>
                                    <input type="text" name="destination" id="destination" required placeholder="Enter Destination" className="input-field" />
                                </div>

                                <div className="input-wrapper">
                                    <label htmlFor="people" className="input-label">Pax Number*</label>
                                    <input type="number" name="people" id="people" required placeholder="No.of People" className="input-field" />
                                </div>

                                <div className="input-wrapper">
                                    <label htmlFor="checkin" className="input-label">Checkin Date**</label>
                                    <input type="date" name="checkin" id="checkin" required className="input-field" />
                                </div>

                                <div className="input-wrapper">
                                    <label htmlFor="checkout" className="input-label">Checkout Date*</label>
                                    <input type="date" name="checkout" id="checkout" required className="input-field" />
                                </div>

                                <button type="submit" className="btn btn-secondary">Inquire now</button>
                            </motion.form>
                        </div>
                    </section>

                    {/* - #POPULAR*/}
                    <section className="popular" id="destination">
                        <motion.div
                            variants={fadeIn("up", 0.2)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.5 }}
                            className="container"
                        >
                            <p className="font-tertiary uppercase text-[20px] tracking-[6px] section-subtitle font-bold">Explore New Horizons</p>
                            <motion.h2
                                className="h2 section-title"
                                variants={fadeIn("up", 0.4)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                Top Activities
                                <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-4"></div>
                            </motion.h2>

                            <motion.p
                                className="section-text"
                                variants={fadeIn("up", 0.6)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                  Embark on a journey through the world's most breathtaking locations. From serene lakes to towering mountains, discover places that inspire awe and adventure.
                            </motion.p>

                            <PopularCarousel />

                            <motion.div 
                            variants={fadeIn("up", 0.7)} 
                            initial="hidden" whileInView="show" 
                            viewport={{ once: true, amount: 0.5 }}>
                            <Link to="/all-activities">
                            <motion.button className="btn btn-primary -mb-4">
                                More Activities
                                </motion.button>
                                </Link>
                            </motion.div>

                        </motion.div>
                    </section>


                    {/* - #PACKAGE */}
                    <section className="package  mb-1 " id="package">
                        <PackagesComp/>
                        <motion.div 
                            variants={fadeIn("up", 0.5)} 
                            initial="hidden" 
                            whileInView="show" 
                            viewport={{ once: true, amount: 0.4 }}>
                            <Link to="/all-packages">
                            <motion.button className="btn btn-primary -mb-4">
                                View All Packages
                            </motion.button>
                            </Link>
                        </motion.div>
                    </section>

                    {/* #GALLERY */}
                    <section className="gallery " id="gallery">
                        <div className="container -mt-7">
                            <p className="section-subtitle font-tertiary uppercase text-[20px] tracking-[6px] font-bold">Photo Gallery</p>
                            <motion.h2
                                className="h2 section-title"
                                variants={fadeIn("up", 0.2)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                               Traveler's Moments in Photos
                            </motion.h2>

                            <motion.p
                                className="section-text"
                                variants={fadeIn("up", 0.3)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                Immerse yourself in the unforgettable experiences shared by our travelers. From stunning landscapes to candid moments, these photos capture the essence of adventure and discovery.
                            </motion.p>

                            <ul className="gallery-list">
                                <motion.li
                                    className="gallery-item"
                                    variants={fadeIn("up", 0.5)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.4 }}
                                >
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-1.jpg" alt="" />
                                    </figure>
                                </motion.li>
                                <motion.li
                                    className="gallery-item"
                                    variants={fadeIn("up", 0.5)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.4 }}
                                >
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-2.jpg" alt="" />
                                    </figure>
                                </motion.li>
                                <motion.li
                                    className="gallery-item"
                                    variants={fadeIn("up", 0.5)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.4 }}
                                >
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-3.jpg" alt="" />
                                    </figure>
                                </motion.li>
                                <motion.li
                                    className="gallery-item"
                                    variants={fadeIn("up", 0.5)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.4 }}
                                >
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-4.jpg" alt="" />
                                    </figure>
                                </motion.li>

                                <motion.li 
                                    variants={fadeIn("up", 0.5)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.4 }}                                
                                    className="gallery-item">
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-5.jpg" alt="" />
                                    </figure>
                                </motion.li>


                            </ul>
                        </div>
                    </section>

                    <section className="relative py-10 md:py-10 bg-gradient-to-r from-[#3B79C9] to-[#2D5FA3] overflow-hidden" id="contact">
                        <motion.div
                            variants={fadeIn("up", 0.1)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="absolute inset-0 opacity-10"
                        >
                        </motion.div>

                        {/* Main Content */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
                        >
                            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                            {/* Left Column */}
                            <div className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
                                <motion.span
                                variants={itemVariants}
                                className="inline-block px-4 py-1 rounded-full bg-white bg-opacity-20 text-white text-sm font-medium mb-4 transform hover:scale-105 transition duration-300"
                                >
                                Get Ready for Your Next Adventure
                                </motion.span>

                                <motion.h2
                                variants={itemVariants}
                                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
                                >
                                Ready for an <span className="text-yellow-300">Unforgettable</span> Journey?
                                </motion.h2>

                                <motion.p
                                variants={itemVariants}
                                className="text-white text-opacity-90 text-lg mb-8 max-w-xl"
                                >
                                From stunning destinations to seamless travel experiences, we're here to bring your dream vacation to life. Let's make memories that will last a lifetime!
                                </motion.p>

                                <motion.div
                                variants={itemVariants}
                                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                                >
                                <button className="px-8 py-4 bg-white text-blue-700 rounded-lg font-semibold shadow-lg hover:bg-opacity-90 transition duration-300 flex items-center justify-center">
                                    <span>Contact Us</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                </button>
                                </motion.div>
                            </div>

                            {/* Right Column */}
                            <motion.div
                                variants={blurVariants}
                                className="w-full max-w-xs lg:max-w-sm xl:max-w-md relative"
                            >
                                <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-400 rounded-full opacity-30 blur-xl"></div>
                                <div className="absolute -bottom-6 -left-6 w-20 bg-blue-300 rounded-full opacity-30 blur-xl"></div>
                                <div className="relative bg-white bg-opacity-10 backdrop-filter backdrop-blur-sm rounded-2xl p-6 border border-white border-opacity-20 shadow-xl transform hover:scale-105 transition duration-500">
                                <img src="/images/home/calogo.png" alt="Logo" className="w-full object-contain" />
                                <div className="mt-6 p-4 bg-white bg-opacity-20 rounded-xl">
                                    <div className="flex items-center space-x-2 mb-4">
                                    <span className="text-white font-medium">Trusted by 10,000+ travelers</span>
                                    </div>
                                    <p className="text-white text-sm italic">"The best travel experience we've ever had. Highly recommended!"</p>
                                </div>
                                </div>
                            </motion.div>
                            </div>
                        </motion.div>

                        {/* Bottom Wave */}
                        <motion.div
                            variants={fadeIn("up", 0.3)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="absolute bottom-0 left-0 right-0"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 200">
                            <path fill="#CACACA" fillOpacity="0.05" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,165.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
                            </svg>
                        </motion.div>
                    </section>

                </article>
            </main>
        </>
    );
}

export default Travel;
