import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import MainpageWrapper from "../components/MainpageWrapper";
import { Link } from "react-router-dom";

export default function allActivities() {
  const [allActivities, setAllActivitiess] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          "http://localhost:8086/api/public/all-activities"
        );

        if (!response.data || response.data.length === 0) {
          throw new Error("No packages found.");
        }
        const shuffledActivities = [...response.data].sort(() => Math.random() - 0.5);
        setAllActivitiess(shuffledActivities);
      } catch (error) {
        setError(error.message || "Error fetching packages");
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  return (
    <MainpageWrapper>
      {/* Banner Image */}
      <div
        className="w-full h-[30vh] bg-cover bg-center relative before:w-full before:h-full before:absolute overflow-hidden before:bg-black/70"
        style={{ backgroundImage: "url(/images/h2.jpg)" }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 py-16 bg-gradient-to-b from-gray-50 to-white rounded-2xl">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 w-full gap-5">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 "></div>
            <p className="text-gray-600 font-medium">Loading packages...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-64 w-full gap-5">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 "></div>
            <p className="text-red-500 bg-red-50 px-4 py-3 rounded-lg">
              {error}, Activities Not Found
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allActivities.map((act, id) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: id * 0.1 }}
                className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden relative hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative aspect-w-16 aspect-h-12 overflow-hidden">
                  <img
                    src={`http://localhost:8086${act.activitiesImageUrl}`}
                    alt={act.activitiesTitle}
                    className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Price */}
                  <div className="absolute top-4 right-4 bg-white/90 px-4 py-2 rounded-full shadow-lg transform translate-x-8 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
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
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {act.activitiesTitle}
                  </h3>
                  <p
                    className="text-gray-600 text-sm mb-4 line-clamp-2"
                    dangerouslySetInnerHTML={{
                      __html: act.activitiesTitleDescription,
                    }}
                  />

                  <Link to={`/all-activities/${act.activitiesId}`}>
                    <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-105">
                      Explore Activities
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </MainpageWrapper>
  );
}
