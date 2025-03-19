import {React, useState} from 'react';
import AdultsDropdown from './AdultsDropdown';
import CheckIn from './CheckIn';
import CheckOut from './CheckOut';
import axios from 'axios';
const BookForm = ({hotelId}) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState( null);
  const [adults, setAdults]= useState('Adult');
  const [Loading, setLoading]= useState(false);
  const [error, setError]= useState(null);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    console.log(startDate)
    try {
      const response = await axios.post("http://localhost:8086/api/v1/hotelBookings/check-availability", {
        arrivalDate:new Date(startDate).toISOString().split('T')[0],
        departureDate:new Date(endDate).toISOString().split('T')[0],
        hotelId,
      });
      console.log("Availability response:", response.data);
    } catch (error) {
      console.error("Error checking availability:", error);
      setError("Failed to check availability. Please try again.");
    } finally {
      setLoading(false);
    }

  };


  return (
    <form onSubmit={handleSubmit} className='h-[300px] lg:h-[70px] w-full'>
      <div className='flex flex-col w-full h-full lg:flex-row'>

        <div className='flex-1 border-r'>
          <CheckIn startDate={startDate} setStartDate={setStartDate} />
        </div>

        <div className='flex-1 border-r'>
          <CheckOut endDate={endDate} setEndDate={setEndDate}/>
        </div>

        <div className='flex-1 border-r'>
          <AdultsDropdown adults={adults} setAdults={setAdults}/>
        </div>

        <button
          type='submit'
          className='w-[200px] bg-[#3B79C9] text-white py-2 transition-all duration-300 ease-in-out hover:bg-[#1E4D91] focus:outline-none focus:ring-2 focus:ring-[#3B79C9]'
        >
          Check Now
        </button>

      </div>
    </form>
  );
};

export default BookForm;
