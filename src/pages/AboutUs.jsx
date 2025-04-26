import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MainpageWrapper from "../components/MainpageWrapper";
import {
  Mountain,
  Globe,
  Map,
  Users,
  Star,
  Clock,
  Shield,
  Hotel,
  ArrowRight,
} from "lucide-react";

// Import animation variants
import {
  fadeIn,
  staggerContainer,
  containerVariants,
  itemVariants,
  blurVariants,
} from "../varient";

export default function AboutUs() {
  // Animated counter implementation
  const [counts, setCounts] = useState({
    customers: 0,
    destinations: 0,
    experience: 0,
    guides: 0,
  });

  const targetCounts = {
    customers: 2500,
    destinations: 35,
    experience: 10,
    guides: 25,
  };

  useEffect(() => {
    const duration = 2000; // 2 seconds for the count animation
    const framesPerSecond = 60;
    const totalFrames = (duration / 1000) * framesPerSecond;

    let frame = 0;
    const counter = setInterval(() => {
      frame++;
      const progress = Math.min(frame / totalFrames, 1);

      // Easing function for smoother animation
      const easeOutQuad = (progress) => 1 - (1 - progress) * (1 - progress);
      const easedProgress = easeOutQuad(progress);

      setCounts({
        customers: Math.floor(easedProgress * targetCounts.customers),
        destinations: Math.floor(easedProgress * targetCounts.destinations),
        experience: Math.floor(easedProgress * targetCounts.experience),
        guides: Math.floor(easedProgress * targetCounts.guides),
      });

      if (frame >= totalFrames) {
        clearInterval(counter);
      }
    }, 1000 / framesPerSecond);

    return () => clearInterval(counter);
  }, []);

  return (
    <MainpageWrapper>
      {/* Hero Banner Section */}
      <motion.div
        variants={blurVariants}
        initial="hidden"
        animate="visible"
        className="w-full h-96 bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: "url(/images/aboutus.jpg)" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <motion.h1
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
            className="text-5xl font-bold mb-4 mt-20"
          >
            About Pokhara Day Tours
          </motion.h1>
          <motion.p
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            animate="show"
            className="text-xl"
          >
            Your gateway to authentic experiences in the heart of Nepal's most
            beautiful region
          </motion.p>
        </div>
      </motion.div>

    
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col lg:flex-row gap-12 items-center"
          >
            <motion.div
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full lg:w-1/2 order-2 lg:order-1"
            >
              <span className="text-accent font-semibold inline-block mb-2">
                OUR STORY
              </span>
              <h2 className="text-4xl font-bold mb-6 leading-tight">
                From Humble Beginnings <br />
                To Sharing Pokhara's Wonders
              </h2>
              <p className="text-gray-700 mb-8 text-lg">
                Our journey began not with a grand vision but with a simple
                dream. Born and raised in Pokhara, our founder faced countless
                challenges during childhood. With no formal education or
                resources, he started guiding travelers at just 15 years
                old—learning from every interaction, listening to stories, and
                falling deeply in love with the art of hospitality.
              </p>
              <p className="text-gray-700 mb-8 text-lg">
                Over 18 years of dedication transformed this passion into
                Pokhara Day Tours and Travel—a company built on authenticity,
                resilience, and heart. Today, we are proud to share the hidden
                treasures of Pokhara, offering experiences that reflect our deep
                connection to its people, culture, and breathtaking landscapes.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-4">
                <motion.div
                  variants={fadeIn("up", 0.2)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className="bg-accent p-2 rounded-full text-white">
                    <Clock className="w-5 h-5" />
                  </div>
                  <p className="font-semibold">18 Years of Passion</p>
                </motion.div>
                <motion.div
                  variants={fadeIn("up", 0.4)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className="bg-accent p-2 rounded-full text-white">
                    <Users className="w-5 h-5" />
                  </div>
                  <p className="font-semibold">Local Guides</p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn("left", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full lg:w-1/2 order-1 lg:order-2"
            >
              <div className="relative">
                <img
                  src="/images/founder.jpeg"
                  alt="Founder of Pokhara Day Tours"
                  className="w-full rounded-lg shadow-2xl object-cover"
                />
                <div className="absolute bottom-4 right-4 bg-accent py-4 px-8 rounded-lg text-white text-center shadow-xl">
                  <h3 className="text-3xl font-bold">2500+</h3>
                  <p>Happy Travelers</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white text-gray-800">
        {/* Separator Line */}
        <div className="border-t border-gray-200 mb-12"></div>

        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {/* Happy Travelers */}
            <motion.div
              variants={fadeIn("up", 0.1)}
              className="text-center p-8 rounded-lg border border-gray-100 shadow-sm transition-all duration-300 group"
            >
              {/* Icon */}
              <Users
                className="mx-auto mb-4 h-12 w-12 text-gray-500 transition-transform duration-300 ease-in-out group-hover:text-accent group-hover:scale-125"
                style={{ transition: "color 0.3s ease, transform 0.3s ease" }}
              />
              <h3 className="text-4xl font-bold mb-2 text-gray-900">
                {counts.customers}+
              </h3>
              <p className="font-medium text-gray-600">Happy Travelers</p>
            </motion.div>

            {/* Local Destinations */}
            <motion.div
              variants={fadeIn("up", 0.2)}
              className="text-center p-8 rounded-lg border border-gray-100 shadow-sm transition-all duration-300 group"
            >
              {/* Icon */}
              <Map
                className="mx-auto mb-4 h-12 w-12 text-gray-500 transition-transform duration-300 ease-in-out group-hover:text-accent   group-hover:scale-125"
                style={{ transition: "color 0.3s ease, transform 0.3s ease" }}
              />
              <h3 className="text-4xl font-bold mb-2 text-gray-900">
                {counts.destinations}+
              </h3>
              <p className="font-medium text-gray-600">Local Destinations</p>
            </motion.div>

            {/* Years Experience */}
            <motion.div
              variants={fadeIn("up", 0.3)}
              className="text-center p-8 rounded-lg border border-gray-100 shadow-sm transition-all duration-300 group"
            >
              {/* Icon */}
              <Clock
                className="mx-auto mb-4 h-12 w-12 text-gray-500 transition-transform duration-300 ease-in-out group-hover:text-accent group-hover:scale-125"
                style={{ transition: "color 0.3s ease, transform 0.3s ease" }}
              />
              <h3 className="text-4xl font-bold mb-2 text-gray-900">
                {counts.experience}+
              </h3>
              <p className="font-medium text-gray-600">Years Experience</p>
            </motion.div>

            {/* Expert Guides */}
            <motion.div
              variants={fadeIn("up", 0.4)}
              className="text-center p-8 rounded-lg border border-gray-100 shadow-sm transition-all duration-300 group"
            >
              {/* Icon */}
              <Shield
                className="mx-auto mb-4 h-12 w-12 text-gray-500 transition-transform duration-300 ease-in-out group-hover:text-accent group-hover:scale-125"
                style={{ transition: "color 0.3s ease, transform 0.3s ease" }}
              />
              <h3 className="text-4xl font-bold mb-2 text-gray-900">
                {counts.guides}+
              </h3>
              <p className="font-medium text-gray-600">Expert Guides</p>
            </motion.div>
          </motion.div>
        </div>
        <div className="border-t border-gray-200 mt-12"></div>
      </section>

      {/* Our Services Section - Simplified with Navigation Buttons */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <motion.span
              variants={itemVariants}
              className="text-accent font-semibold"
            >
              EXPLORE OUR OFFERINGS
            </motion.span>
            <motion.h2
              variants={itemVariants}
              className="h2 section-title mt-2 mb-6"
            >
              Discover What We Offer
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-gray-600 max-w-2xl mx-auto mb-10"
            >
              From thrilling adventures to peaceful cultural experiences, we
              provide comprehensive services tailored to your preferences and
              schedule.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  title: "Tour Packages",
                  description:
                    "Discover our carefully curated tour packages featuring treks, adventure combos, and cultural experiences.",
                  icon: <Mountain className="w-8 h-8 mb-2" />,
                  button: "View All Packages",
                  to: "/all-packages",
                  delay: 0.1,
                },
                {
                  title: "Activities",
                  description:
                    "Explore our range of exciting activities including paragliding, boating, hiking, and cultural immersions.",
                  icon: <Globe className="w-8 h-8 mb-2" />,
                  button: "Browse Activities",
                  to: "/all-activities",
                  delay: 0.2,
                },
                {
                  title: "Accommodations",
                  description:
                    "Find the perfect place to stay with our selection of premium hotels, lodges, and authentic homestays.",
                  icon: <Hotel className="w-8 h-8 mb-2" />,
                  button: "Find Hotels",
                  to: "/hotel",
                  delay: 0.3,
                },
              ].map((service, index) => (
                <motion.div
                  variants={fadeIn("up", service.delay)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  key={index}
                  className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all group"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="text-accent mb-4">{service.icon}</div>
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full"
                    >
                      <Link
                        to={service.to}
                        className="flex items-center justify-center gap-2 bg-accent/90 text-white px-6 py-3 rounded-full font-medium hover:bg-accent transition-colors duration-300 w-full"
                      >
                        {service.button}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <motion.span
              variants={itemVariants}
              className="text-accent font-semibold"
            >
              WHY CHOOSE US
            </motion.span>
            <motion.h2
              variants={itemVariants}
              className=" h2 section-title  mt-2 mb-4"
            >
              The Pokhara Day Tours Difference
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col lg:flex-row gap-16 items-center mb-20"
          >
            <motion.div
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <img
                src="/images/local.jpeg"
                alt="Local Expert Guides"
                className="w-full rounded-lg shadow-xl object-cover"
              />
            </motion.div>

            <motion.div
              variants={fadeIn("left", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-accent p-3 rounded-full text-white">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">Local Expertise</h3>
              </div>
              <p className="text-gray-700 text-lg mb-6">
                Our guides are born and raised in Pokhara, with intimate
                knowledge of the region's hidden gems. With their deep cultural
                connection and extensive training, they provide insights that go
                beyond what you'll find in any guidebook.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="bg-green-500 rounded-full p-1">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Native Pokhara guides who speak multiple languages
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="bg-green-500 rounded-full p-1">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Certified mountaineering and cultural experts
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="bg-green-500 rounded-full p-1">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Insider access to hidden viewpoints and local communities
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Z-Pattern Row 2 */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col lg:flex-row-reverse gap-16 items-center mb-20"
          >
            <motion.div
              variants={fadeIn("left", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <img
                src="/images/person.jpeg"
                alt="Personalized Service"
                className="w-full rounded-lg shadow-xl object-cover"
              />
            </motion.div>

            <motion.div
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-accent p-3 rounded-full text-white">
                  <Star className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">Personalized Service</h3>
              </div>
              <p className="text-gray-700 text-lg mb-6">
                Every tour is customizable to your preferences, pace, and
                interests - never generic. We take the time to understand
                exactly what you're looking for, whether it's adventure,
                relaxation, cultural immersion, or a perfect blend of all three.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="bg-green-500 rounded-full p-1">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Customized itineraries tailored to your interests
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="bg-green-500 rounded-full p-1">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Flexible scheduling and pace adjustments
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="bg-green-500 rounded-full p-1">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  24/7 support throughout your stay in Pokhara
                </li>
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col lg:flex-row gap-16 items-center"
          >
            <motion.div
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <img
                src="/images/sust.jpeg"
                alt="Sustainable Tourism"
                className="w-full rounded-lg shadow-xl object-cover"
              />
            </motion.div>

            <motion.div
              variants={fadeIn("left", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-accent p-3 rounded-full text-white">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">Sustainable Tourism</h3>
              </div>
              <p className="text-gray-700 text-lg mb-6">
                We prioritize eco-friendly practices and support local
                communities through our operations. By choosing Pokhara Day
                Tours, you're contributing to responsible tourism that preserves
                the natural beauty and cultural heritage of Nepal for
                generations to come.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="bg-green-500 rounded-full p-1">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Partnerships with local family-owned businesses
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="bg-green-500 rounded-full p-1">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Waste reduction and environmental protection initiatives
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <div className="bg-green-500 rounded-full p-1">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Support for local education and conservation projects
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>


    </MainpageWrapper>
  );
}
