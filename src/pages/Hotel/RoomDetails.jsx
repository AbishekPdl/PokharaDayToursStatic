import { useContext } from 'react';
import { hotelRules } from '../../constants/data';
import { useParams } from 'react-router-dom';
import { FaCheck } from 'react-icons/fa';
import AdultsDropdown from '../../components/Hotel/AdultsDropdown';
import CheckIn from '../../components/Hotel/CheckIn';
import CheckOut from '../../components/Hotel/CheckOut';
import { RoomInfo } from '../../contexts/RoomContext';
import KidsDropdown from '../../components/Hotel/KidsDropdown';
import MainpageWrapper from '../../components/MainpageWrapper';

const RoomDetails = () => {
  const { id } = useParams(); // id get form url (/room/:id) as string...
  const { rooms } = useContext(RoomInfo);

  const room = rooms.find(room => room.id === +id);
  const { name, description, facilities, price, imageLg } = room ?? {};

  return (
    <MainpageWrapper>
        <section className="font-sans">
      {/* Hero Banner */}
      <div 
        className='relative flex justify-center items-center bg-cover bg-center h-[60vh] md:h-[70vh]'
        style={{ backgroundImage: `url(${imageLg})` }}
      >
        <div className='absolute inset-0 bg-gradient-to-b from-black/80 to-black/60' />
        <div className="container px-4 mx-auto relative z-10 text-center">
          <h1 className='text-4xl md:text-5xl lg:text-6xl text-white font-primary tracking-wider'>
            {name} <span className="font-light">Details</span>
          </h1>
        </div>
      </div>

      {/* Content Section */}
      <div className='container mx-auto px-4 lg:px-8'>
        <div className='flex flex-col lg:flex-row lg:gap-x-12 py-16 md:py-24'>

          {/* Left Column */}
          <div className='w-full lg:w-[60%] mb-12 lg:mb-0'>
            <h2 className='text-3xl md:text-4xl font-primary mb-6 text-gray-800'>{name}</h2>
            <p className='mb-8 text-gray-600 leading-relaxed'>{description}</p>
            
            <div className="overflow-hidden rounded-lg shadow-md mb-10">
              <img 
                className='w-full h-auto object-cover hover:scale-105 transition-transform duration-700' 
                src={imageLg} 
                alt={name || "Room"} 
              />
            </div>

            <div className='mt-12'>
              <h3 className='text-2xl font-primary mb-4 text-gray-800'>Room Amenities</h3>
              <p className='mb-10 text-gray-600 leading-relaxed'>
                Experience luxury and comfort with our carefully selected amenities designed to make your stay exceptional. Each feature has been thoughtfully included to enhance your experience and provide the perfect atmosphere for relaxation.
              </p>

              {/* Facilities Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {facilities && facilities.map((item, index) => (
                  <div key={index} className='flex items-center gap-x-4 p-4 border border-gray-100 rounded-md shadow-sm hover:shadow-md transition-shadow duration-300 bg-white'>
                    <div className='text-2xl text-accent flex-shrink-0'>{item.icon && <item.icon />}</div>
                    <div className='text-gray-700 font-medium'>{item.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className='w-full lg:w-[40%]'>
            {/* Reservation Box */}
            <div className='rounded-lg shadow-lg overflow-hidden mb-12'>
              <div className='bg-accent/10 p-6 border-b border-accent/20'>
                <h3 className='text-2xl font-primary text-gray-800 mb-1'>Your Reservation</h3>
                <p className='text-sm text-gray-500'>Book your perfect stay</p>
              </div>
 
              
              <div className='py-8 px-6 bg-accent/20 mb-12'>
              <div className='flex flex-col space-y-4 mb-4'>
                <div className='h-[60px]'> <CheckIn /> </div>
                <div className='h-[60px]'> <CheckOut /> </div>
                <div className='h-[60px]'> <AdultsDropdown /> </div>
                <div className='h-[60px]'> <KidsDropdown /> </div>
              </div>
              
              <div className='pt-4'>
                  <button className='w-full py-4 bg-accent hover:bg-accent/90 text-white rounded-md font-medium tracking-wide transition-colors duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg'>
                    <span>Book Now</span>
                    <span className='font-bold'>${price}</span>
                  </button>
                </div>
            </div>
              
            </div>

            {/* Hotel Rules */}
            <div className='bg-white rounded-lg shadow-md p-6'>
              <h3 className='text-2xl font-primary text-gray-800 mb-4'>Hotel Rules</h3>
              <p className='mb-6 text-gray-600 leading-relaxed'>
                To ensure all our guests enjoy a pleasant stay, we kindly ask you to observe the following guidelines during your time with us.
              </p>

              <ul className='space-y-4'>
                {hotelRules.map(({ rules }, idx) => (
                  <li key={idx} className='flex items-start gap-x-3'>
                    <span className='text-accent mt-1 flex-shrink-0'><FaCheck /></span>
                    <span className='text-gray-700'>{rules}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    </MainpageWrapper>

  );
};

export default RoomDetails;
