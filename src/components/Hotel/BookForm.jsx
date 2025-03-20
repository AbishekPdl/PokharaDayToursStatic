import {React, useState} from 'react';
import CheckIn from './CheckIn';
import CheckOut from './CheckOut';
import axios from 'axios';
const BookForm = ({hotelId, setAvailableRoomTypes}) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState( null);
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
      setAvailableRoomTypes(response.data);
    
      console.log("Availability response:", response.data);
    } catch (error) {
      console.error("Error checking availability:", error);
      setError("Failed to check availability. Please try again.");
    } finally {
      setLoading(false);
    }

  };

  return (
    <div>
      <form onSubmit={handleSubmit} className='h-[300px] lg:h-[70px] w-full'>
        <div className='flex flex-col w-full h-full lg:flex-row'>
          <div className='flex-1 border-r'>
            <CheckIn startDate={startDate} setStartDate={setStartDate} />
          </div>
          <div className='flex-1 border-r'>
            <CheckOut endDate={endDate} setEndDate={setEndDate} startDate={startDate} />
          </div>
          <button
            type='submit'
            disabled={Loading} // Disable the button when loading
            className={`w-[200px] ${
              error ? 'bg-red-400 text-red-700 hover:text-red-600' : 'bg-[#3B79C9] hover:bg-[#1E4D91]'
            } text-white py-2 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#3B79C9] relative`}
          >
            {Loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-red-600"></div>
              <span>Error</span>
            </div>
              
            ) : (
              <span>Check Now</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};


export default BookForm;
