import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../varient';
import axios from 'axios';
import { Link } from 'react-router-dom';
export default function PackagesComp() {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Data fetching effect
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("http://localhost:8086/api/public/all-tours");
                console.log(response);
                setPackages(response.data);
            } catch (err) {
                setError("Error fetching packages");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);


    return (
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

    {loading ? (
        <div className="flex flex-col items-center justify-center h-64 w-full gap-5">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        <p className="ml-3 text-gray-600 font-medium">Loading...</p>
        </div>
        ) : error ? (
            <div className="flex flex-col items-center justify-center h-64 w-full gap-5">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 "></div>
            <p className="text-red-500 bg-red-50 px-4 py-3 rounded-lg">{error}, Package Not Found</p>
          </div>

        ) : (
            <ul className="package-list">
                {packages.slice(0,4).map((pkg, index) => (
                    <motion.li
                        key={pkg.id || index} 
                        variants={fadeIn(index % 2 === 0 ? "right" : "left", 0.2)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <div className="package-card w-full h-[350px] flex flex-col overflow-hidden">
                            <figure className="card-banner w-full h-[200px] overflow-hidden">
                                <img src={`http://localhost:8086${pkg.packageImageUrl}`} 
                                alt={pkg.packagetitle} 
                                loading="lazy" 
                                className="w-full h-full object-cover"
                                />
                            </figure>
                            <div className="card-content">
                                <h3 className="h3 card-title">{pkg.packageTitle}</h3>
                                <p className="card-text">{pkg.packageTitleDescription}</p>
                            </div>
                            <div className="card-price">
                                <div className="wrapper">
                                    <p className="reviews">(24)reviews</p>
                                    <div className="card-rating">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i}>★</span>
                                        ))}
                                    </div>
                                </div>
                                <p className="price">
                                    ${pkg.packagePrice}
                                    <span>/ per person</span>
                                </p>
                                <Link to= {`all-packages/${pkg.packageId}`}>
                                <button className="btn btn-secondary">Explore Now</button>
                                </Link>

                            </div>
                        </div>
                    </motion.li>
                ))}
            </ul>
    )}
</div>
    );
}