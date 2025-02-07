import React from 'react';
import { motion } from 'framer-motion'; // Correct import
import { fadeIn } from '../varient';
import PopularCarousel from '../components/PopularCarousel';

function Travel() {
    return (
        <>
            <main>
                <article>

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
                            <p className="section-subtitle">Uncover place</p>
                            <motion.h2
                                className="h2 section-title"
                                variants={fadeIn("up", 0.4)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                Popular destination
                            </motion.h2>

                            <motion.p
                                className="section-text"
                                variants={fadeIn("up", 0.6)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                Fusce hic augue velit wisi quibusdam pariatur, iusto primis, nec nemo, rutrum. Vestibulum cumque laudantium. Sit ornare mollitia tenetur, aptent.
                            </motion.p>

                            <PopularCarousel />

                            <motion.button
                                className="btn btn-primary -mb-4"
                                variants={fadeIn("up", 0.8)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                More destinations
                            </motion.button>
                        </motion.div>
                    </section>

                    {/* - #PACKAGE */}
                    <section className="package" id="package">
                        <div className="container py-2 -mt-14">
                            <motion.div
                                variants={fadeIn("up", 0.2)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                                
                            >
                                <p className="section-subtitle">Popular Packages</p>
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
                                    Fusce hic augue velit wisi quibusdam pariatur, iusto primis, nec nemo, rutrum. Vestibulum cumque laudantium. Sit ornare mollitia tenetur, aptent.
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
                                            <img src="/images/home/packege-1.jpg" alt="" loading="lazy" />
                                        </figure>
                                        <div className="card-content">
                                            <h3 className="h3 card-title">Experience The Great Holiday On Beach</h3>
                                            <p className="card-text">
                                                Laoreet, voluptatum nihil dolor esse quaerat mattis explicabo maiores, est aliquet porttitor! Eaque, cras, aspernatur.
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
                                            <img src="/images/home/packege-2.jpg" alt="" loading="lazy" />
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
                                            <img src="/images/home/packege-3.jpg" alt="" loading="lazy" />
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
                                className="btn btn-primary"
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
                    <section className="gallery border" id="gallery">
                        <div className="container border -mt-7">
                            <p className="section-subtitle">Photo Gallery</p>
                            <motion.h2
                                className="h2 section-title"
                                variants={fadeIn("up", 0.2)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                Photo's From Travellers
                            </motion.h2>

                            <motion.p
                                className="section-text"
                                variants={fadeIn("up", 0.4)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                Fusce hic augue velit wisi quibusdam pariatur, iusto primis, nec nemo, rutrum. Vestibulum cumque laudantium. Sit ornare mollitia tenetur, aptent.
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
                    <section className="cta" id="contact">
                        <motion.div 
                            className="container"
                            variants={fadeIn("up", 0.2)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.7 }}
                        >
                            <motion.div 
                            className="cta-content"
                            variants={fadeIn("up", 0.4)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.7 }}
                        >
                            <p className="section-subtitle">Call To Action</p>

                                <h2 className="h2 section-title">
                                    Ready For Unforgettable Travel. Remember Us!
                                </h2>

                                <p className="section-text">
                                    Fusce hic augue velit wisi quibusdam pariatur, iusto primis, nec nemo, rutrum. Vestibulum cumque
                                    laudantium. Sit ornare mollitia tenetur, aptent.
                                </p>
                            </motion.div>

                            <motion.button 
                                className="btn btn-secondary"
                                variants={fadeIn("up", 0.6)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.7 }}
                            >
                                Contact Us !
                            </motion.button>
                        </motion.div>
                    </section>
                </article>
            </main>
        </>
    );
}

export default Travel;
