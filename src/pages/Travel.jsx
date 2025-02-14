import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { fadeIn } from '../varient';
import PopularCarousel from '../components/PopularCarousel';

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
                                className="w-full h-2 bg-blue-600 mx-auto rounded-full  fixed top-0 left-0"></motion.div>

                    {/* #HERO */}
                    <section className="hero" id="home">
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
                                className="hero-text"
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
                            <p className="section-subtitle font-bold">Explore New Horizons</p>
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
                            variants={fadeIn("up", 0.8)} 
                            initial="hidden" whileInView="show" 
                            viewport={{ once: true, amount: 0.5 }}>
                            <Link to="/all-activities">
                            <motion.button className="btn btn-primary -mb-4">
                                More destinations
                                </motion.button>
                                </Link>
                            </motion.div>
                        </motion.div>
                    </section>

                    {/* - #PACKAGE */}
                    <section className="package  mb-1 " id="package">
                        <div className="container py-2 -mt-14">
                            <motion.div
                                variants={fadeIn("up", 0.2)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                                
                            >
                                <p className="section-subtitle font-bold">Popular Packages</p>
                                <motion.h2
                                    className="h2 section-title"
                                    variants={fadeIn("up", 0.4)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    Checkout Our Packages
                                </motion.h2>

                                <motion.p
                                    className="section-text"
                                    variants={fadeIn("up", 0.6)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    Discover our carefully curated travel packages designed to make your trip to Pokhara unforgettable. Whether you're seeking adventure, relaxation, or cultural experiences, we have the perfect itinerary for you.
                                </motion.p>
                            </motion.div>

                            <ul className="package-list">
                                {/* Package 1 */}
                                <motion.li
                                    variants={fadeIn("right", 0.2)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    <div className="package-card">
                                        <figure className="card-banner">
                                            <img src="/images/home/muktinath.jpg" alt="" loading="lazy" />
                                        </figure>
                                        <div className="card-content">
                                            <h3 className="h3 card-title">Experience The Great Holiday On Beach</h3>
                                            <p className="card-text">
                                            Picture yourself basking in the sun, with the sound of waves in the background. Discover the perfect beach getaway, offering relaxation, adventure, and unforgettable moments by the sea.

                                            </p>
                                        </div>
                                        <div className="card-price">
                                            <div className="wrapper">
                                                <p className="reviews">(25 reviews)</p>
                                                <div className="card-rating">
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                </div>
                                            </div>
                                            <p className="price">
                                                $550
                                                <span>/ per person</span>
                                            </p>
                                            <button className="btn btn-secondary">Book Now</button>
                                        </div>
                                    </div>
                                </motion.li>

                                {/* Package 2 */}
                                <motion.li
                                    variants={fadeIn("left", 0.2)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    <div className="package-card">
                                        <figure className="card-banner">
                                            <img src="/images/home/mardi.jpg" alt="" loading="lazy" />
                                        </figure>
                                        <div className="card-content">
                                            <h3 className="h3 card-title">Summer Holiday To The Oxolotan River</h3>
                                            <p className="card-text">
                                                Laoreet, voluptatum nihil dolor esse quaerat mattis explicabo maiores, est aliquet porttitor! Eaque, cras, aspernatur.
                                            </p>
                                        </div>
                                        <div className="card-price">
                                            <div className="wrapper">
                                                <p className="reviews">(20 reviews)</p>
                                                <div className="card-rating">
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                </div>
                                            </div>
                                            <p className="price">
                                                $520
                                                <span>/ per person</span>
                                            </p>
                                            <button className="btn btn-secondary">Book Now</button>
                                        </div>
                                    </div>
                                </motion.li>

                                {/* Package 3 */}
                                <motion.li
                                    variants={fadeIn("right", 0.2)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    <div className="package-card">
                                        <figure className="card-banner">
                                            <img src="/images/home/annapurna.jpg" alt="" loading="lazy" />
                                        </figure>
                                        <div className="card-content">
                                            <h3 className="h3 card-title">Santorini Island's Weekend Vacation</h3>
                                            <p className="card-text">
                                                Laoreet, voluptatum nihil dolor esse quaerat mattis explicabo maiores, est aliquet porttitor! Eaque, cras, aspernatur.
                                            </p>
                                        </div>
                                        <div className="card-price">
                                            <div className="wrapper">
                                                <p className="reviews">(40 reviews)</p>
                                                <div className="card-rating">
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                </div>
                                            </div>
                                            <p className="price">
                                                $660
                                                <span>/ per person</span>
                                            </p>
                                            <button className="btn btn-secondary">Book Now</button>
                                        </div>
                                    </div>
                                </motion.li>

                            </ul>

                            <motion.button
                                className="btn btn-primary -mb-5 "
                                variants={fadeIn("up", 0.8)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                View All Packages
                            </motion.button>
                        </div>
                    </section>

                    {/* #GALLERY */}
                    <section className="gallery " id="gallery">
                        <div className="container -mt-7">
                            <p className="section-subtitle font-bold">Photo Gallery</p>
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
                                variants={fadeIn("up", 0.4)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                Immerse yourself in the unforgettable experiences shared by our travelers. From stunning landscapes to candid moments, these photos capture the essence of adventure and discovery.
                            </motion.p>

                            <ul className="gallery-list">
                                <motion.li
                                    className="gallery-item"
                                    variants={fadeIn("up", 0.6)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-1.jpg" alt="" />
                                    </figure>
                                </motion.li>
                                <motion.li
                                    className="gallery-item"
                                    variants={fadeIn("up", 0.6)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-2.jpg" alt="" />
                                    </figure>
                                </motion.li>
                                <motion.li
                                    className="gallery-item"
                                    variants={fadeIn("up", 0.6)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-3.jpg" alt="" />
                                    </figure>
                                </motion.li>
                                <motion.li
                                    className="gallery-item"
                                    variants={fadeIn("up", 0.6)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                >
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-4.jpg" alt="" />
                                    </figure>
                                </motion.li>

                                <motion.li 
                                    variants={fadeIn("up", 0.6)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}                                
                                    className="gallery-item">
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-5.jpg" alt="" />
                                    </figure>
                                </motion.li>


                            </ul>
                        </div>
                    </section>

                    <section className="cta relative" id="contact">
                        <motion.div 
                            className="container px-4 relative z-10"
                            variants={fadeIn("up", 0.2)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.7 }}
                        >
                            <motion.div 
                                className="cta-content text-center"
                                variants={fadeIn("up", 0.4)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.7 }}
                            >
                                <p className="section-subtitle mx-auto">Get Ready for Your Next Adventure</p>

                                <h2 className="h2 section-title">
                                    Ready for an Unforgettable Journey? Let Us Make It Happen!
                                </h2>

                                <p className="section-text">
                                    From stunning destinations to seamless travel experiences, we’re here to bring your dream vacation to life. Let’s make memories that will last a lifetime!
                                </p>
                            </motion.div>

                            <motion.div 
                                className="mx-auto w-[80%] md:w-[200px] lg:w-[300px] mt-4"
                                variants={fadeIn("up", 0.6)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.7 }}
                            >
                                <img src="/images/home/calogo.png" alt="Logo" className="w-[100%]" />
                            </motion.div>


                        </motion.div>

                        <motion.button 
                            className="btn btn-secondary mx-auto md:inline-block mt-6"
                            variants={fadeIn("up", 0.6)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.7 }}
                        >
                            Contact Us !
                        </motion.button>            
                    </section>

                </article>
            </main>
        </>
    );
}

export default Travel;
