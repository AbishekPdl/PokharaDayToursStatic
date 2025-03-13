import { React, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaEye, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { fadeIn, containerVariants, itemVariants, blurVariants, titleAnimation  } from '../../varient';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Loading } from '../Admin';
const Room = () => {
  const [allVendorsHotel, setAllVendorsHotel] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await axios.get("http://localhost:8086/api/v1/hotels");
        setAllVendorsHotel(response.data);
        console.log(response.data);
      } catch (error) {
        console.log(error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  console.log(allVendorsHotel);


  return (
    <motion.div
      className="container mx-auto lg:px-0 lg:py-24 py-12"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        className="text-center"
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.p
          className="font-tertiary uppercase text-[15px] tracking-[6px]"
          variants={titleAnimation}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={1}
        >
          Pokhara Day tours Hotel booking
        </motion.p>
        <motion.h2
          className="font-primary text-[45px] mb-6"
          variants={titleAnimation}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={2}
        >
          Room & Suites
        </motion.h2>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {loading ? (
          <motion.div 
            className="col-span-1 md:col-span-2 lg:col-span-3 flex justify-center items-center py-20 gap-5 "
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
          >
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-orange-500 "></div>
            Loading...
          </motion.div>
        ) : error ? (
          // Error message rendered in the grid
          <motion.div 
            className="col-span-1 md:col-span-2 lg:col-span-3 flex justify-center items-center py-20 gap-5"
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
          >
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            <div className="text-red-500 bg-red-50 px-4 py-3 rounded-lg">Error fetching hotels</div>
          </motion.div>
        ) : (
          // Render hotel items when data is loaded
          allVendorsHotel.map((hotel, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full group transform hover:-translate-y-2"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={index}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {/* Hotel Image Container */}
              <motion.div
                className="overflow-hidden h-64 relative"
                variants={blurVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                {/* Image with zoom effect */}
                <img
                  src={`http://localhost:8086/${hotel.hotelImageUrl}`}
                  alt={hotel.hotelImageUrl}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay that appears on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Quick view button that appears in center on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out">
                  <Link
                    to={`/hotel/${hotel.hotelName}`}
                    className="flex items-center gap-2 px-6 py-3 bg-white/90 hover:bg-white text-accent hover:text-accent/80 rounded-full font-medium text-sm backdrop-blur-sm transform hover:scale-105 transition-all duration-300"
                  >
                    <FaEye className="text-accent" />
                    View Details
                  </Link>
                </div>
              </motion.div>

              {/* Hotel Stats */}
              <motion.div
                className="bg-white shadow-md max-w-[85%] mx-auto -mt-8 relative z-10 rounded-md py-3 px-4 flex justify-between items-center transition-transform duration-300 group-hover:shadow-lg"
                variants={fadeIn("up", 0.3 + index * 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="flex items-center gap-x-2">
                  <div className="text-accent">
                    <FaMapMarkerAlt className="text-base group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-sm font-medium text-gray-700">
                    <span className="text-gray-500 mr-1">Location:</span>
                    {hotel.hotelDestination}
                  </div>
                </div>

                <div className="flex items-center gap-x-2">
                  <div className="text-accent">
                    <FaPhone className="text-lg group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-sm font-medium text-gray-700">
                    <span className="text-gray-500 mr-1">Contact:</span>
                    {hotel.hotelContact}
                  </div>
                </div>
              </motion.div>

              {/* Hotel Content */}
              <motion.div
                className="p-6 flex flex-col flex-grow"
                variants={fadeIn("up", 0.4 + index * 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <Link to={`/hotel/${hotel.hotelId}`} className="group/title inline-block">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover/title:text-accent transition-colors duration-300 inline-flex items-center">
                    {hotel.hotelName}
                    <FaArrowRight className="ml-2 opacity-0 -translate-x-2 group-hover/title:opacity-100 group-hover/title:translate-x-0 transition-all duration-300 text-sm" />
                  </h3>
                </Link>

                <p className="text-gray-600 mb-6 line-clamp-2">
                  {hotel.hotelDescription && hotel.hotelDescription.length > 56
                    ? `${hotel.hotelDescription.slice(0, 56)}...`
                    : hotel.hotelDescription}
                </p>

                {/* Bottom space filler */}
                <div className="flex-grow"></div>

                {/* Price and Book Button */}
                <div className="mt-auto">
                  <div className="flex justify-between items-center mb-4 transition-transform duration-300 group-hover:scale-105">
                    <div className="text-sm text-gray-500">Starting from</div>
                    <div className="text-xl font-bold text-accent">${hotel.hotelPrice}</div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <Link
                      to={`/hotel/${hotel.hotelId}`}
                      className="relative block w-full py-3 px-4 bg-accent text-white text-center rounded-md font-medium overflow-hidden group-hover:shadow-md transition-all duration-300"
                    >
                      <span className="relative z-10 group-hover:text-white transition-colors duration-300">Book Now</span>
                      <span className="absolute inset-0 bg-gray-800 -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></span>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))
        )}
      </motion.div>
    </motion.div>
  );
};

export default Room;