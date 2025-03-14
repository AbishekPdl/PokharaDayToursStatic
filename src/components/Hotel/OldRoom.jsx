import {React, useState, useEffect} from 'react';
import { BsArrowsFullscreen, BsPeople } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaEye} from 'react-icons/fa';
import axios from 'axios';
import { Loading } from '../Admin';

const OldRoom = ({ room }) => {
  // const [allvendorsHotel, setAllVendorsHotel] = useState([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(false);


  // useEffect(()=>{
  //   const fetchHotels = async ()=>{
  //     try {
  //       const response = await axios.get("http://localhost:8086/api/v1/hotels");
  //       setAllVendorsHotel(response.data);         
  //     } catch (error) {
  //       console.log(error);
  //       setError(true);
  //     }finally {
  //       setLoading(false);
  //     }
  //   } 
  //   fetchHotels();
  // },[]);

  // console.log(allvendorsHotel);

  // if (loading){
  //   return <div className='text-center py-12'><Loading/></div>
  // }
  // if (error){
  //   return <div className='text-center py-12 text-red-500'>Error fetching hotels</div>
  // }

  const { id, name, image, size, maxPerson, description, price } = room ?? {};

  return (
  //   <div className='bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full group transform hover:-translate-y-2'>
  //   {/* Room Image Container */}
  //   <div className='overflow-hidden h-64 relative'>
  //     {/* Image with zoom effect */}
  //     <img 
  //       src={image} 
  //       alt={name || "Room"} 
  //       className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110' 
  //     />
      
  //     {/* Overlay that appears on hover */}
  //     <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
      
  //     {/* Quick view button that appears in center on hover */}
  //     <div className='absolute inset-0 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out'>
  //       <Link 
  //         to={`/room/${id}`} 
  //         className='flex items-center gap-2 px-6 py-3 bg-white/90 hover:bg-white text-accent hover:text-accent/80 rounded-full font-medium text-sm backdrop-blur-sm transform hover:scale-105 transition-all duration-300'
  //       >
  //         <FaEye className="text-accent" />
  //         Quick View
  //       </Link>
  //     </div>
  //   </div>

  //   {/* Room Stats */}
  //   <div className='bg-white shadow-md max-w-[85%] mx-auto -mt-8 relative z-10 rounded-md py-3 px-4 flex justify-between items-center transition-transform duration-300 group-hover:shadow-lg'>
  //     <div className='flex items-center gap-x-2'>
  //       <div className='text-accent'>
  //         <BsArrowsFullscreen className='text-base group-hover:scale-110 transition-transform duration-300' />
  //       </div>
  //       <div className='text-sm font-medium text-gray-700 w-[60px] '>
  //         <span className='text-gray-500 mr-1'>Size:</span>{size}m²
  //       </div>
  //     </div>

  //     <div className='flex items-center gap-x-2'>
  //       <div className='text-accent'>
  //         <BsPeople className='text-lg group-hover:scale-110 transition-transform duration-300' />
  //       </div>
  //       <div className='text-sm font-medium text-gray-700'>
  //         <span className='text-gray-500 mr-1'>Max:</span>{maxPerson}
  //       </div>
  //     </div>
  //   </div>

  //   {/* Room Content */}
  //   <div className='p-6 flex flex-col flex-grow'>
  //     <Link to={`/room/${id}`} className='group/title inline-block'>
  //       <h3 className='text-xl font-semibold text-gray-800 mb-2 group-hover/title:text-accent transition-colors duration-300 inline-flex items-center'>
  //         {name}
  //         <FaArrowRight className='ml-2 opacity-0 -translate-x-2 group-hover/title:opacity-100 group-hover/title:translate-x-0 transition-all duration-300 text-sm' />
  //       </h3>
  //     </Link>

  //     <p className='text-gray-600 mb-6 line-clamp-2'>
  //       {description && description.length > 56 
  //         ? `${description.slice(0, 56)}...` 
  //         : description}
  //     </p>
      
  //     {/* Bottom space filler */}
  //     <div className='flex-grow'></div>
      
  //     {/* Price and Book Button */}
  //     <div className='mt-auto'>
  //       <div className='flex justify-between items-center mb-4 transition-transform duration-300 group-hover:scale-105'>
  //         <div className='text-sm text-gray-500'>Starting from</div>
  //         <div className='text-xl font-bold text-accent'>${price}</div>
  //       </div>
        
  //       <Link
  //         to={`/room/${id}`}
  //         className='relative block w-full py-3 px-4 bg-accent text-white text-center rounded-md font-medium overflow-hidden group-hover:shadow-md transition-all duration-300'
  //       >
  //         <span className='relative z-10 group-hover:text-white transition-colors duration-300'>Book Now</span>
  //         <span className='absolute inset-0 bg-gray-800 -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out'></span>
  //       </Link>
  //     </div>
  //   </div>
  // </div>


    <div className='bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full group transform hover:-translate-y-2'>
      {/* Room Image Container */}
      <div className='overflow-hidden h-64 relative'>
        {/* Image with zoom effect */}
        <img 
          src={image} 
          alt={name || "Room"} 
          className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110' 
        />
        
        {/* Overlay that appears on hover */}
        <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
        
        {/* Quick view button that appears in center on hover */}
        <div className='absolute inset-0 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out'>
          <Link 
            to={`/room/${id}`} 
            className='flex items-center gap-2 px-6 py-3 bg-white/90 hover:bg-white text-accent hover:text-accent/80 rounded-full font-medium text-sm backdrop-blur-sm transform hover:scale-105 transition-all duration-300'
          >
            <FaEye className="text-accent" />
            Quick View
          </Link>
        </div>
      </div>

      {/* Room Stats */}
      <div className='bg-white shadow-md max-w-[85%] mx-auto -mt-8 relative z-10 rounded-md py-3 px-4 flex justify-between items-center transition-transform duration-300 group-hover:shadow-lg'>
        <div className='flex items-center gap-x-2'>
          <div className='text-accent'>
            <BsArrowsFullscreen className='text-base group-hover:scale-110 transition-transform duration-300' />
          </div>
          <div className='text-sm font-medium text-gray-700 w-[60px] '>
            <span className='text-gray-500 mr-1'>Size:</span>{size}m²
          </div>
        </div>

        <div className='flex items-center gap-x-2'>
          <div className='text-accent'>
            <BsPeople className='text-lg group-hover:scale-110 transition-transform duration-300' />
          </div>
          <div className='text-sm font-medium text-gray-700'>
            <span className='text-gray-500 mr-1'>Max:</span>{maxPerson}
          </div>
        </div>
      </div>

      {/* Room Content */}
      <div className='p-6 flex flex-col flex-grow'>
        <Link to={`/room/${id}`} className='group/title inline-block'>
          <h3 className='text-xl font-semibold text-gray-800 mb-2 group-hover/title:text-accent transition-colors duration-300 inline-flex items-center'>
            {name}
            <FaArrowRight className='ml-2 opacity-0 -translate-x-2 group-hover/title:opacity-100 group-hover/title:translate-x-0 transition-all duration-300 text-sm' />
          </h3>
        </Link>

        <p className='text-gray-600 mb-6 line-clamp-2'>
          {description && description.length > 56 
            ? `${description.slice(0, 56)}...` 
            : description}
        </p>
        
        {/* Bottom space filler */}
        <div className='flex-grow'></div>
        
        {/* Price and Book Button */}
        <div className='mt-auto'>
          <div className='flex justify-between items-center mb-4 transition-transform duration-300 group-hover:scale-105'>
            <div className='text-sm text-gray-500'>Starting from</div>
            <div className='text-xl font-bold text-accent'>${price}</div>
          </div>
          
          <Link
            to={`/room/${id}`}
            className='relative block w-full py-3 px-4 bg-accent text-white text-center rounded-md font-medium overflow-hidden group-hover:shadow-md transition-all duration-300'
          >
            <span className='relative z-10 group-hover:text-white transition-colors duration-300'>Book Now</span>
            <span className='absolute inset-0 bg-gray-800 -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out'></span>
          </Link>

          
          <Link
            to={`/room/${id}`}
            className='relative block w-full py-3 px-4 bg-accent text-white text-center rounded-md font-medium overflow-hidden group-hover:shadow-md transition-all duration-300'
          >
            <span className='relative z-10 group-hover:text-white transition-colors duration-300'>Book Now</span>
            <span className='absolute inset-0 bg-gray-800 -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out'></span>
          </Link>

          
        </div>
      </div>
    </div>
  );
};

export default OldRoom;