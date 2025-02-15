import React ,{useState, useEffect} from 'react'
import { motion } from 'framer-motion';
import { FaCar, FaUser, FaSuitcase, FaTicketAlt, FaUtensils, FaMoneyBill, FaMapMarkerAlt, FaClock, FaMountain, FaCalendarDay, FaHotel, FaCheck, FaTimes, FaHiking, FaChevronDown,  FaChevronUp,  FaArrowRight, FaMapMarkedAlt,FaExclamationTriangle} from 'react-icons/fa';
import { LuPackage2 } from "react-icons/lu";
import { FiMap } from "react-icons/fi";
import K from '/images/khalti.png';
import { fadeIn, containerVariants, itemVariants, titleAnimation } from '../varient';
import { Loading } from '../components/Admin';
import { useParams } from 'react-router-dom';
import axios from "axios";
import MainpageWrapper from '../components/MainpageWrapper';
import BookingForm from '../components/BookingForm';

export default function SingleActivities() {
  const { id } = useParams();
  const [openDay, setOpenDay] = useState(null);
  const [singleActivities, setSingleActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);


  const toggleDay = (day) => {
    setOpenDay(openDay === day ? null : day);
  };

  useEffect(() => {
    const fetchActivity = async () => {
      console.log('Starting fetch for activity with ID:', id);
      setLoading(true);
      try {
        const response = await axios.get(`http://localhost:8086/api/v1/activities/${id}`);
        console.log('Full API Response:', response);

        if (!response.data) {
          console.warn('Response data is empty or null');
          throw new Error("No activity found.");
        }
        console.log('Setting activity data:', response.data);
        setSingleActivities(response.data);
      } catch (error) {
        setError(error.message || "Error fetching activity");
      } finally {
        setLoading(false);
      }
    };

    fetchActivity();
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
        <>
        <Loading />
        <p className=" text-red-500 font-medium flex justify-center pt-36 ">
        ❌ {error}
        </p>
        </>
    );
  }


  // const parsedContent = parse(singleActivities.activitiesDescription, {
  //   replace: (domNode) => {
  //     if (domNode.name === 'h1') {
  //       return <h1 className="text-4xl font-bold text-gray-900 mb-4">{domNode.children[0].data}</h1>;
  //     }
  //     if (domNode.name === 'h2') {
  //       return <h2 className="text-3xl font-bold text-gray-900 mb-4">{domNode.children[0].data}</h2>;
  //     }
  //     if (domNode.name === 'p') {
  //       return <p className="text-lg text-gray-700 mb-4">{domNode.children[0].data}</p>;
  //     }
  //     return domNode;
  //   },
  // });

  // console.log("MY contents",parsedContent);
  // console.log("MY raw contents", singleActivities.activitiesDescription);
  
  return (
    <MainpageWrapper>
       {/* Banner Image */}
    <div className="w-full h-[30vh] bg-cover bg-center relative before:w-full before:h-full before:absolute overflow-hidden before:bg-black/70" 
        style={{ backgroundImage: 'url(/images/bg4.png)' }}>
    </div>
    
    <div className="package-details-container grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 py-2 ">
      
      {/* Left Side - Scrollable Content */}
      <div className="lg:col-span-2 space-y-8">

        <div className="mx-auto container
        text-center border  py-9 flex  flex-row justify-center items-center gap-3 relative rounded-lg shadow-xl border-gray-300 bg-gradient-to-br from-yellow-200 to-purple-100">

          <FaMapMarkerAlt className="text-red-500 text-4xl md:text-6xl animate-bounce" />

          {/* Animated Title */}
          <h1 className="relative text-4xl md:text-6xl font-bold text-gray-900 flex items-center group py-3">
            {singleActivities.activitiesTitle.split("").map((char, index) => (
              <motion.span
                key={index}
                custom={index}
                initial="hidden"
                animate="show"
                variants={titleAnimation}
                className="relative transition-colors duration-300 group-hover:text-blue-500"
              >
                {char}
              </motion.span>
            ))}

          </h1>
        </div>

        {/* Activity Image */}
        <motion.div
          variants={fadeIn("up", 0.4)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="activity-image"
        >
          <img
            className="w-full h-96 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-500"
            src={`http://localhost:8086${singleActivities.activitiesImageUrl}`}
            alt={singleActivities.activitiesImageUrl}
          />
        </motion.div>


        {/* Trip Information Section */}
        <motion.div
          variants={fadeIn("right", 0.5)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="trip-information bg-gray-50 p-6 rounded-lg shadow-sm"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Trip Information</h3>
         
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Trip Duration */}
            <div className="flex items-center">
              <FaClock className="text-blue-500 mr-3 text-2xl" />
              <div>
                <p className="text-lg font-semibold text-gray-700">Trip Duration</p>
                <p className="text-gray-600">{singleActivities.activitiesDuration} hours</p>
              </div>
            </div>

            {/* Max Altitude */}
            <div className="flex items-center">
              <FaMountain className="text-blue-500 mr-3 text-2xl" />
              <div>
                <p className="text-lg font-semibold text-gray-700">Max. Altitude</p>
                <p className="text-gray-600">As per Description</p>
              </div>
            </div>

            {/* Trip Type */}
            <div className="flex items-center">
              <FaCalendarDay className="text-blue-500 mr-3 text-2xl" />
              <div>
                <p className="text-lg font-semibold text-gray-700">Trip Type</p>
                <p className="text-gray-600">Activities</p>
              </div>
            </div>

            {/* Destination */}
            <div className="flex items-center">
              <FaMapMarkerAlt className="text-blue-500 mr-3 text-2xl" />
              <div>
                <p className="text-lg font-semibold text-gray-700">Destination</p>
                <p className="text-gray-600">{singleActivities.activitiesDestination}</p>
              </div>
            </div>

            {/* Starts At */}
            <div className="flex items-center">
              <FaHotel className="text-blue-500 mr-3 text-2xl" />
              <div>
                <p className="text-lg font-semibold text-gray-700">Starts At</p>
                <p className="text-gray-600">Pokhara</p>
              </div>
            </div>

            {/* Transport */}
            <div className="flex items-center">
              <FaCar className="text-blue-500 mr-3 text-2xl" />
              <div>
                <p className="text-lg font-semibold text-gray-700">Transport</p>
                <p className="text-gray-600">As Per Itinerary</p>
              </div>
            </div>

            {/* Trip Grade */}
            <div className="flex items-center">
              <FaHiking className="text-blue-500 mr-3 text-2xl" />
              <div>
                <p className="text-lg font-semibold text-gray-700">Trip Grade</p>
                <p className="text-gray-600">Moderate</p>
              </div>
            </div>

            {/* Ends At */}
            <div className="flex items-center">
              <FaHotel className="text-blue-500 mr-3 text-2xl" />
              <div>
                <p className="text-lg font-semibold text-gray-700">Ends At</p>
                <p className="text-gray-600">Pokhara</p>
              </div>
            </div>
          </div>
          
        </motion.div>

        <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
          <motion.div
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="bg-white p-6 rounded-lg shadow-lg border border-gray-200"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{singleActivities.activitiesTitle} Overview</h2>
            {/* {parsedContent} */}
            <p className="text-lg text-gray-700 mb-4">
              Experience the best of travel with our exclusive package designed to provide comfort, adventure, and unforgettable memories. Our package ensures a hassle-free experience, covering all essential aspects of your journey.
            </p>
            
            <p className="text-lg text-gray-700 mb-4">
              This package offers premium accommodation, guided sightseeing tours, and luxurious transportation to make your trip seamless. Whether you're traveling solo or in a group, we tailor our services to fit your needs.
            </p>
            
            <p className="text-lg text-gray-700 mb-4">
              Explore breathtaking landscapes, historic landmarks, and vibrant cultures while enjoying world-class hospitality. Our well-planned itinerary ensures that you make the most out of your time, covering top attractions and hidden gems alike.
            </p>
            
            <p className="text-lg text-gray-700 mb-4">
              Safety and convenience are our top priorities. We provide expert guides, 24/7 customer support, and flexible options to cater to your preferences. Rest assured, our team is dedicated to making your trip an extraordinary experience.
            </p>
            
             
            <button
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none transition duration-300 shadow-md"
            >
              Learn More
            </button>
          </motion.div>
        </div>


        {/* Itinerary */}
        <motion.div
        variants={fadeIn("up", 0.4)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      className="activity-itinerary"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-4"><FiMap /> Travel Itinerary</h2>
      <div className='bg-blue-400 h-1 w-20 mb-9'></div>
      <div className="space-y-4">
        {/* Day 1 */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:bg-blue-50">
          <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleDay(1)}>
            <h3 className="text-2xl font-semibold text-gray-800">Day 1: Arrival and Sightseeing</h3>
            {openDay === 1 ? <FaChevronUp className="text-blue-500" /> : <FaChevronDown className="text-blue-500" />}
          </div>
          {openDay === 1 && (
            <ul className="space-y-2 mt-4">
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 9:00 AM - Pick-up from hotel</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 9:30 AM - Pumdikot Shiva Statue</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 10:00 AM - Peace Stupa</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 10:30 AM - Devi's Fall</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 11:00 AM - Gupteswar Cave</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 11:30 AM - Bindabasini Temple</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 12:00 PM - Seti River Gorge</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 12:30 PM - International Mountain Museum</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 1:00 PM - Drop-off at hotel</li>
            </ul>
          )}
        </div>

        {/* Day 2 */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:bg-blue-50">
          <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleDay(2)}>
            <h3 className="text-2xl font-semibold text-gray-800">Day 2: Exploration and Departure</h3>
            {openDay === 2 ? <FaChevronUp className="text-blue-500" /> : <FaChevronDown className="text-blue-500" />}
          </div>
          {openDay === 2 && (
            <ul className="space-y-2 mt-4">
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 8:00 AM - Morning Hike</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 12:00 PM - Return to Kathmandu</li>
              <li className="text-lg text-gray-700 flex items-center"><FaArrowRight className="text-blue-500 mr-2" /> 2:00 PM - Check-out and Departure</li>
            </ul>
          )}
        </div>
      </div>
        </motion.div>

        <div className="max-w-7xl mx-auto p-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Inclusions */}
            <motion.div
            
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-xl shadow-lg border border-green-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center space-x-3 mb-6">
                <FaCheck className="text-3xl text-green-500" />
                <h3 className="text-2xl font-bold text-gray-800">Activity Includes</h3>
              </div>
              <div className="space-y-4">
                {[
                  { icon: FaCar, text: "Transportation: Comfortable air-conditioned vehicle" },
                  { icon: FaUser, text: "Professional Guide: Knowledgeable guide throughout the tour" },
                  { icon: FaSuitcase, text: "Porter: Assistance with luggage if necessary" },
                  { icon: FaTicketAlt, text: "All Entry Fees: All entry fees for the listed sights" }

                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center p-3 bg-white/70 rounded-lg hover:bg-white hover:shadow-md transition-all duration-300"
                  >
                    <item.icon className="text-xl text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Exclusions */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-xl shadow-lg border border-red-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center space-x-3 mb-6">
                <FaTimes className="text-3xl text-red-500" />
                <h3 className="text-2xl font-bold text-gray-800">Activity Excludes</h3>
              </div>
              <div className="space-y-4">
                {[
                  { icon: FaUtensils, text: "Meals: Any food or drink items not included in the tour" },
                  { icon: FaMoneyBill, text: "Personal Expenses: Souvenirs, tips, etc." },
                  { icon: FaMapMarkedAlt, text: "Sightseeing Routes: We may adjust the route based on your preferences" },
                  { icon: FaExclamationTriangle, text: "Cancellations: We reserve the right to cancel the tour at any time without notice" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center p-3 bg-white/70 rounded-lg hover:bg-white hover:shadow-md transition-all duration-300"
                  >
                    <item.icon className="text-xl text-red-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>


      </div>

      {/* Right Side*/}

      <div className="lg:col-span-1 lg:sticky lg:top-8 lg:h-screen lg:overflow-y-auto">
        <motion.div
          variants={fadeIn("left", 0.6)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="booking-section p-8 rounded-lg shadow-xl border border-gray-200 bg-gradient-to-br from-yellow-100 to-purple-50"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Booking Details</h3>
          <div className="space-y-6">
            {/* Activity Details */}
            <div className="price bg-white p-4 rounded-lg shadow-sm">
              <p className="text-xl font-bold text-gray-800 flex gap-2 items-center">
                <LuPackage2 className="w-6 h-6 text-blue-600" />
                {singleActivities.activitiesTitle}
              </p>
              <p className="text-lg text-gray-700 mt-3">
                Price per Person: <span className="font-bold text-4xl pt-3 text-blue-600">$ {singleActivities.activitiesPrice}</span>
              </p>
              <p className="text-lg text-gray-700 font-medium mt-3 bg-blue-100 px-3 py-2 rounded-lg">
                🎉 Group Discount Available! (applied upon arrival)
              </p>
            </div>

            {/* CAPTCHA Section */}
            <div className="captcha border p-4 rounded-lg bg-white shadow-sm text-center">
              <p className="text-gray-700">Please complete the CAPTCHA to proceed.</p>
              {/* CAPTCHA Component Goes Here */}
            </div>

            {/* Payment Methods */}
            <div className="payment-methods">
              <h4 className="text-2xl font-semibold text-gray-900 mb-4">Payment Methods</h4>
              <ul className="space-y-4">
                <li className="flex  justify-center items-center text-gray-700 text-lg font-medium bg-white  py-6 rounded-lg shadow-sm">
                  <img src={K} alt="Khalti" className="w-[50%] h-full mr-3 flex animate-bounce" /> 
                </li>
                {/* Add more payment methods if needed */}
              </ul>
            </div>

            {/* Booking Button */}
            <button
            onClick={()=>setShowBookingForm(true)}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 focus:outline-none transition duration-300 shadow-lg transform hover:scale-105"
            >
              Confirm & Book Now
            </button>
            <BookingForm setShowBookingForm={setShowBookingForm} showBookingForm={showBookingForm}/>
          </div>
        </motion.div>
      </div>


    </div>
    </MainpageWrapper>
  );
}
