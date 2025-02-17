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
import parse from 'html-react-parser';
import * as cheerio from 'cheerio';

export default function SingleActivities() {
  const { id } = useParams();
  const [openDay, setOpenDay] = useState(null);
  const [singleActivities, setSingleActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [parsedContent, setParsedContent] = useState(null);
  const [itineraryParsedContent, setItineraryParsedContent] = useState(null);

  
  useEffect(() => {
    if (singleActivities?.activitiesDescription) {
      try {
        const cleanContent = singleActivities.activitiesDescription.toString();
        const parsed = parse(cleanContent, {
          replace: (domNode) => {
            if (!domNode.name) return;

            // Helper function to render children properly
            const renderChildren = (node) => {
              if (!node.children) return null;
              
              return node.children.map((child, index) => {
                if (child.type === 'text') return child.data;
                
                if (child.name) {
                  switch (child.name) {
                    case 'strong':
                      return (
                        <strong key={index} className="font-bold">
                          {renderChildren(child)}
                        </strong>
                      );
                    case 'br':
                      return <br key={index} />;
                    default:
                      return renderChildren(child);
                  }
                }
                
                if (typeof child === 'string') return child;
                return null;
              });
            };

            // Wrap each element with motion.custom
            switch (domNode.name) {
              case 'h1':
                return (
                  <motion.h1
                  variants={fadeIn("down", 0.5)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                    className="text-3xl font-bold text-gray-600 mt-5 mb-3 border-b-2 border-blue-100 pb-2 transition-colors duration-300 hover:text-blue-500"
                  >
                    {renderChildren(domNode)}
                  </motion.h1>
                );
              case 'h2':
                return (
                  <motion.h2
                  variants={fadeIn("left", 0.5)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                    className="text-xl font-semibold text-gray-600 mt-4 pb-2 transition-colors duration-300 hover:text-blue-500"
                  >
                    {renderChildren(domNode)}
                  </motion.h2>
                );
              case 'p':
                return (
                  <motion.p
                  variants={fadeIn("right", 0.7)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                    className="text-lg text-gray-500 mb-4 leading-relaxed hover:text-gray-800 "
                  >
                    {renderChildren(domNode)}
                  </motion.p>
                );
              case 'ul':
                return (
                  <motion.ul
                  variants={fadeIn("left", 0.4)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                    className="list-disc pl-6 mb-4 text-gray-700"
                  >
                    {renderChildren(domNode)}
                  </motion.ul>
                );
              case 'li':
                return (
                  <motion.li
                    variants={itemVariants}
                    className="mb-2"
                  >
                    {renderChildren(domNode)}
                  </motion.li>
                );
              case 'a':
                return (
                  <motion.a
                  variants={fadeIn("right", 0.4)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                    href={domNode.attribs?.href}
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    {renderChildren(domNode)}
                  </motion.a>
                );
              default:
                return null;
            }
          }
        });
        setParsedContent(parsed);
      } catch (error) {
        console.error('Parsing error:', error);
      }
    }
  }, [singleActivities?.activitiesDescription]);


  // useEffect(() => {
  //   if (singleActivities?.activitiesItinerary) {
  //     try {
  //       const cleanContent = singleActivities.activitiesItinerary.toString();
  //       let dayCounter = 0;

  //       const iParsed = parse(cleanContent, {
  //         replace: (domNode) => {
  //           if (!domNode.name) return;

  //           const renderChildren = (node) => {
  //             if (!node.children) return null;
              
  //             return node.children.map((child, index) => {
  //               if (child.type === 'text') return child.data;
                
  //               if (child.name === 'strong') {
  //                 return (
  //                   <strong key={index} className="font-bold">
  //                     {renderChildren(child)}
  //                   </strong>
  //                 );
  //               }
                
  //               if (typeof child === 'string') return child;
  //               return renderChildren(child);
  //             });
  //           };

  //           switch (domNode.name) {
  //             case 'h1':
  //               dayCounter++;
  //               const currentDay = dayCounter;
  //               return (
  //                 <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:bg-blue-50">
  //                   <div 
  //                     className="flex justify-between items-center cursor-pointer" 
  //                     onClick={() => toggleDay(currentDay)}
  //                   >
  //                     <h3 className="text-2xl font-semibold text-gray-800">
  //                       {renderChildren(domNode)}
  //                     </h3>
  //                     {openDay === currentDay ? 
  //                       <FaChevronUp className="text-blue-500" /> : 
  //                       <FaChevronDown className="text-blue-500" />
  //                     }
  //                   </div>
  //                   <motion.div
  //                     initial={{ height: 0, opacity: 0 }}
  //                     animate={{ 
  //                       height: openDay === currentDay ? 'auto' : 0,
  //                       opacity: openDay === currentDay ? 1 : 0
  //                     }}
  //                     className="overflow-hidden"
  //                   >
  //                     {domNode.next && (
  //                       <ul className="space-y-2 mt-4">
  //                         {domNode.next.children?.map((child, index) => {
  //                           if (child.name === 'li') {
  //                             return (
  //                               <motion.li
  //                                 key={index}
  //                                 variants={{
  //                                   hidden: { opacity: 0, x: -20 },
  //                                   visible: { 
  //                                     opacity: 1, 
  //                                     x: 0,
  //                                     transition: { delay: index * 0.1 }
  //                                   }
  //                                 }}
  //                                 initial="hidden"
  //                                 animate="visible"
  //                                 className="text-lg text-gray-700 flex items-center"
  //                               >
  //                                 <FaArrowRight className="text-blue-500 mr-2 flex-shrink-0" />
  //                                 <span className="flex-1">
  //                                   {renderChildren(child)}
  //                                 </span>
  //                               </motion.li>
  //                             );
  //                           }
  //                           return null;
  //                         })}
  //                       </ul>
  //                     )}
  //                   </motion.div>
  //                 </div>
  //               );

  //             default:
  //               return null;
  //           }

  //         }
  //       });
  //       setItineraryParsedContent(iParsed);
  //     } catch (error) {
  //       console.error('Parsing error:', error);
  //     }
  //   }
  // }, [singleActivities?.activitiesItinerary, openDay]);

  
  //   if (singleActivities?.activitiesItinerary) {
  //     try {
  //       const cleanContent = singleActivities.activitiesItinerary.toString();
  //       const iParsed = parse(cleanContent, {
  //         replace: (domNode) => {
  //           if (!domNode.name) return;
  
  //           const renderChildren = (node) => {
  //             if (!node.children) return null;
              
  //             return node.children.map((child, index) => {
  //               if (child.type === 'text') return child.data;
                
  //               if (child.name) {
  //                 switch (child.name) {
  //                   case 'strong':
  //                     return (
  //                       <strong key={index} className="font-bold">
  //                         {renderChildren(child)}
  //                       </strong>
  //                     );
  //                   case 'br':
  //                     return <br key={index} />;
  //                   default:
  //                     return renderChildren(child);
  //                 }
  //               }
                
  //               if (typeof child === 'string') return child;
  //               return null;
  //             });
  //           };
  
  //           switch (domNode.name) {
  //             case 'h1':
  //               return (
  //                 <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:bg-blue-50">
  //                   <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleDay(1)}>
  //                     <h3 className="text-2xl font-semibold text-gray-800">
  //                       {renderChildren(domNode)}
  //                     </h3>
  //                     <FaChevronDown className="text-blue-500" />
  //                   </div>
  //                   <ul className="space-y-2 mt-4">
  //                     {renderChildren(domNode)}
  //                   </ul>
  //                 </div>
  //               );
                
  //             case 'p':
  //               return (
  //                 <p className="text-lg text-gray-700">
  //                   {renderChildren(domNode)}
  //                 </p>
  //               );
  
  //             case 'ul':
  //               return (
  //                 <ul className="space-y-2 mt-4">
  //                   {renderChildren(domNode)}
  //                 </ul>
  //               );
  
  //             case 'li':
  //               return (
  //                 <li className="text-lg text-gray-700 flex items-center">
  //                   <FaArrowRight className="text-blue-500 mr-2" />
  //                   {renderChildren(domNode)}
  //                 </li>
  //               );
  
  //             default:
  //               return null;
  //           }
  //         }
  //       });
  //       setItineraryParsedContent(iParsed);
  //     } catch (error) {
  //       console.error('Parsing error:', error);
  //     }
  //   }
  // }, [singleActivities?.activitiesItinerary]);
  
  
  // useEffect(() => {
  //   if (singleActivities?.activitiesItinerary) {
  //     try {
  //       const cleanContent = singleActivities.activitiesItinerary.toString();
  //       let dayCounter = 0;
  //       let processedNodes = new Set();

  //       const iParsed = parse(cleanContent, {
  //         replace: (domNode) => {
  //           if (!domNode.name || processedNodes.has(domNode)) return;

  //           const renderChildren = (node) => {
  //             if (!node.children) return null;
              
  //             return node.children.map((child, index) => {
  //               if (child.type === 'text') return child.data;
                
  //               if (child.name === 'strong') {
  //                 return (
  //                   <strong key={index} className="font-bold">
  //                     {renderChildren(child)}
  //                   </strong>
  //                 );
  //               }
                
  //               if (typeof child === 'string') return child;
  //               return renderChildren(child);
  //             });
  //           };

  //           if (domNode.name === 'h1') {
  //             dayCounter++;
  //             const currentDay = dayCounter;
              
  //             // Find the next sibling that's a list (ol/ul)
  //             const listNode = domNode.next;
  //             if (listNode) {
  //               processedNodes.add(listNode); // Mark the list as processed
  //             }

  //             return (
  //               <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:bg-blue-50">
  //                 <div 
  //                   className="flex justify-between items-center cursor-pointer" 
  //                   onClick={() => toggleDay(currentDay)}
  //                 >
  //                   <h3 className="text-2xl font-semibold text-gray-800">
  //                     {renderChildren(domNode)}
  //                   </h3>
  //                   {openDay === currentDay ? 
  //                     <FaChevronUp className="text-blue-500" /> : 
  //                     <FaChevronDown className="text-blue-500" />
  //                   }
  //                 </div>
  //                 {openDay === currentDay && listNode && (
  //                   <motion.ul
  //                     initial={{ height: 0, opacity: 0 }}
  //                     animate={{ height: 'auto', opacity: 1 }}
  //                     className="space-y-2 mt-4"
  //                   >
  //                     {listNode.children
  //                       .filter(child => child.name === 'li')
  //                       .map((child, index) => (
  //                         <motion.li
  //                           key={index}
  //                           initial={{ opacity: 0, x: -20 }}
  //                           animate={{ 
  //                             opacity: 1, 
  //                             x: 0,
  //                             transition: { delay: index * 0.1 }
  //                           }}
  //                           className="text-lg text-gray-700 flex items-center"
  //                         >
  //                           <FaArrowRight className="text-blue-500 mr-2 flex-shrink-0" />
  //                           <span className="flex-1">
  //                             {renderChildren(child)}
  //                           </span>
  //                         </motion.li>
  //                       ))}
  //                   </motion.ul>
  //                 )}
  //               </div>
  //             );
  //           }

  //           return null;
  //         }
  //       });
  //       setItineraryParsedContent(iParsed);
  //     } catch (error) {
  //       console.error('Parsing error:', error);
  //     }
  //   }
  // }, [singleActivities?.activitiesItinerary, openDay]);


  // useEffect(() => {
  //   if (singleActivities?.activitiesItinerary) {
  //     try {
  //       const cleanContent = singleActivities.activitiesItinerary.toString();
  //       let dayCounter = 0;
  //       const processedNodes = new Set();

  //       // const parseContent = () => {
  //       //   return parse(cleanContent, {
  //       //     replace: (domNode) => {
  //       //       // Skip if not an element or already processed
  //       //       if (!domNode.name || processedNodes.has(domNode)) {
  //       //         return null;
  //       //       }

  //       //       const renderChildren = (node) => {
  //       //         if (!node?.children) return null;
                
  //       //         return node.children.map((child, index) => {
  //       //           // Handle text nodes
  //       //           if (child.type === 'text') {
  //       //             return child.data;
  //       //           }
                  
  //       //           // Handle strong tags
  //       //           if (child.name === 'strong') {
  //       //             return (
  //       //               <strong key={index} className="font-bold">
  //       //                 {renderChildren(child)}
  //       //               </strong>
  //       //             );
  //       //           }
                  
  //       //           // Handle direct string content
  //       //           if (typeof child === 'string') {
  //       //             return child;
  //       //           }

  //       //           return renderChildren(child);
  //       //         });
  //       //       };

  //       //       // Only process h1 tags as main containers
  //       //       if (domNode.name === 'h1') {
  //       //         dayCounter++;
  //       //         const currentDay = dayCounter;

  //       //         // Find the next sibling that's a list
  //       //         let listNode = domNode.next;
  //       //         while (listNode && !['ol', 'ul'].includes(listNode.name)) {
  //       //           listNode = listNode.next;
  //       //         }

  //       //         // Mark both h1 and list as processed
  //       //         processedNodes.add(domNode);
  //       //         if (listNode) {
  //       //           processedNodes.add(listNode);
  //       //         }

  //       //         return (
  //       //           <div key={currentDay} className="mb-4">
  //       //             <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:bg-blue-50 transition-colors">
  //       //               <div 
  //       //                 className="flex justify-between items-center cursor-pointer" 
  //       //                 onClick={() => toggleDay(currentDay)}
  //       //               >
  //       //                 <h3 className="text-2xl font-semibold text-gray-800">
  //       //                   {renderChildren(domNode)}
  //       //                 </h3>
  //       //                 {openDay === currentDay ? 
  //       //                   <FaChevronUp className="text-blue-500" /> : 
  //       //                   <FaChevronDown className="text-blue-500" />
  //       //                 }
  //       //               </div>
  //       //               {openDay === currentDay && listNode && (
  //       //                 <motion.div
  //       //                   initial={{ height: 0, opacity: 0 }}
  //       //                   animate={{ height: 'auto', opacity: 1 }}
  //       //                   transition={{ duration: 0.3 }}
  //       //                   className="mt-4"
  //       //                 >
  //       //                   <div className="space-y-2">
  //       //                     {listNode.children
  //       //                       .filter(child => child.name === 'li')
  //       //                       .map((child, index) => (
  //       //                         <motion.div
  //       //                           key={index}
  //       //                           initial={{ opacity: 0, x: -20 }}
  //       //                           animate={{ 
  //       //                             opacity: 1, 
  //       //                             x: 0,
  //       //                             transition: { delay: index * 0.1 }
  //       //                           }}
  //       //                           className="flex items-start"
  //       //                         >
  //       //                           <FaArrowRight className="text-blue-500 mt-1.5 mr-2 flex-shrink-0" />
  //       //                           <div className="text-lg text-gray-700 flex-1">
  //       //                             {renderChildren(child)}
  //       //                           </div>
  //       //                         </motion.div>
  //       //                       ))}
  //       //                   </div>
  //       //                 </motion.div>
  //       //               )}
  //       //             </div>
  //       //           </div>
  //       //         );
  //       //       }

  //       //       return null;
  //       //     }
  //       //   });
  //       // };

  //       const parseContent = () => {
  //         return parse(cleanContent, {
  //           replace: (domNode) => {
  //             // Skip if not an element or already processed
  //             if (!domNode.name || processedNodes.has(domNode)) {
  //               return null;
  //             }
        
  //             const renderChildren = (node) => {
  //               if (!node?.children) return null;
        
  //               return node.children.map((child, index) => {
  //                 if (child.type === 'text') {
  //                   return child.data;
  //                 }
        
  //                 if (child.name === 'strong') {
  //                   return (
  //                     <strong key={index} className="font-bold">
  //                       {renderChildren(child)}
  //                     </strong>
  //                   );
  //                 }
        
  //                 if (typeof child === 'string') {
  //                   return child;
  //                 }
        
  //                 return renderChildren(child);
  //               });
  //             };
        
  //             // Process only h1 tags as main containers
  //             if (domNode.name === 'h1') {
  //               dayCounter++;
  //               const currentDay = dayCounter;
        
  //               let listNode = domNode.next;
  //               while (listNode && !['ol', 'ul'].includes(listNode.name)) {
  //                 listNode = listNode.next;
  //               }
        
  //               // Mark both h1 and list as processed to prevent duplicate rendering
  //               processedNodes.add(domNode);
  //               if (listNode) {
  //                 processedNodes.add(listNode);
  //               }
        
  //               return (
  //                 <div key={currentDay} className="mb-4">
  //                   <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:bg-blue-50 transition-colors">
  //                     <div
  //                       className="flex justify-between items-center cursor-pointer"
  //                       onClick={() => toggleDay(currentDay)}
  //                     >
  //                       <h3 className="text-2xl font-semibold text-gray-800">
  //                         {renderChildren(domNode)}
  //                       </h3>
  //                       {openDay === currentDay ? (
  //                         <FaChevronUp className="text-blue-500" />
  //                       ) : (
  //                         <FaChevronDown className="text-blue-500" />
  //                       )}
  //                     </div>
  //                     {openDay === currentDay && listNode && (
  //                       <motion.div
  //                         initial={{ height: 0, opacity: 0 }}
  //                         animate={{ height: 'auto', opacity: 1 }}
  //                         transition={{ duration: 0.3 }}
  //                         className="mt-4"
  //                       >
  //                         <div className="space-y-2">
  //                           {listNode.children
  //                             .filter((child) => child.name === 'li')
  //                             .map((child, index) => (
  //                               <motion.div
  //                                 key={index}
  //                                 initial={{ opacity: 0, x: -20 }}
  //                                 animate={{
  //                                   opacity: 1,
  //                                   x: 0,
  //                                   transition: { delay: index * 0.1 },
  //                                 }}
  //                                 className="flex items-start"
  //                               >
  //                                 <FaArrowRight className="text-blue-500 mt-1.5 mr-2 flex-shrink-0" />
  //                                 <div className="text-lg text-gray-700 flex-1">
  //                                   {renderChildren(child)}
  //                                 </div>
  //                               </motion.div>
  //                             ))}
  //                         </div>
  //                       </motion.div>
  //                     )}
  //                   </div>
  //                 </div>
  //               );
  //             }
        
  //             // Prevent rendering of already processed nodes
  //             if (processedNodes.has(domNode)) {
  //               return null;
  //             }
        
  //             return null;
  //           },
  //         });
  //       };
        
  //       const parsed = parseContent();
  //       setItineraryParsedContent(parsed);
  //     } catch (error) {
  //       console.error('Parsing error:', error);
  //     }
  //   }
  // }, [singleActivities?.activitiesItinerary, openDay]);

  useEffect(() => {
    if (singleActivities?.activitiesItinerary) {
      try {
        const $ = cheerio.load(singleActivities.activitiesItinerary);
        const days = [];
        
        // Extract each h1 and its subsequent ul
        $('h1').each((index, element) => {
          const title = $(element).text();
          const ul = $(element).next('ol');
          const activities = [];
          
          ul.find('li').each((i, li) => {
            // Extract text and remove markdown bold syntax
            const text = $(li).text().replace(/\*\*/g, '').trim();
            activities.push(text);
          });
          
          days.push({ title, activities });
        });
  
        // Generate JSX for each day
        const parsedDays = days.map((day, index) => (
          <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-sm hover:bg-blue-50 mt-4">
            <div 
              className="flex justify-between items-center cursor-pointer" 
              onClick={() => toggleDay(index + 1)} // Ensure toggleDay handles dynamic indexes
            >
              <h3 className="text-2xl font-semibold text-gray-800">{day.title}</h3>
              {openDay === (index + 1) ? (
                <FaChevronUp className="text-blue-500" />
              ) : (
                <FaChevronDown className="text-blue-500" />
              )}
            </div>
            {openDay === (index + 1) && (
              <ul className="space-y-2 mt-4">
                {day.activities.map((activity, i) => (
                  <li key={i} className="text-lg text-gray-700 flex items-center">
                    <FaArrowRight className="text-blue-500 mr-2" />
                    {activity}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ));
        console.log(days);
        console.log(parsedDays);
        setItineraryParsedContent(parsedDays);
      } catch (error) {
        console.error('Parsing error:', error);
      }
    }
  }, [singleActivities?.activitiesItinerary, openDay]);

  console.log(itineraryParsedContent)
  
console.log(singleActivities.activitiesItinerary);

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
  console.log("Pharsed Content",parsedContent);

  
console.log(itineraryParsedContent);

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

        <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-gray-50 p-3 rounded-lg shadow-sm"
    >
      <motion.div 
        variants={containerVariants}
        className="bg-white p-3 rounded-lg shadow-lg border border-gray-200"
      >
        <motion.h2
          variants={fadeIn("up", 0.1)}
          initial="hidden"
          animate="show"
          className="text-3xl font-bold text-gray-900 mb-2"
        >
          {singleActivities?.activitiesTitle} Overview
        </motion.h2>
        <motion.div
          variants={containerVariants}
          className="prose max-w-none"
        >
          {parsedContent}
        </motion.div>
      </motion.div>
    </motion.div>
  


        {/* Itinerary */}
        {/* <motion.div
        variants={fadeIn("up", 0.4)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      className="activity-itinerary"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-4"><FiMap /> Travel Itinerary</h2>
      <div className='bg-blue-400 h-1 w-20 mb-9'></div>
      <div className="space-y-4">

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
        </motion.div> */}

<motion.div
      // variants={fadeIn("up", 0.4)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      className="activity-itinerary"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-4">
        <FiMap /> Travel Itinerary
      </h2>
      <div className="bg-blue-400 h-1 w-20 mb-9"></div>
      <div className="space-y-4">
        {itineraryParsedContent}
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
