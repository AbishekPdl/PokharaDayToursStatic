import AdultsDropdown from './AdultsDropdown';
import CheckIn from './CheckIn';
import CheckOut from './CheckOut';
import KidsDropdown from './KidsDropdown';
import { RoomInfo } from '../../contexts/RoomContext';
import { useContext } from 'react';
const BookForm = () => {

  const { handleCheck } = useContext(RoomInfo);


  return (
    <form className='h-[300px] lg:h-[70px] w-full'>
      <div className='flex flex-col w-full h-full lg:flex-row'>

        <div className='flex-1 border-r'>
          <CheckIn />
        </div>

        <div className='flex-1 border-r'>
          <CheckOut />
        </div>

        <div className='flex-1 border-r'>
          <AdultsDropdown />
        </div>

        <div className='flex-1 border-r'>
          <KidsDropdown />
        </div>

        <button
          type='submit'
          className='w-[200px] bg-[#3B79C9] text-white py-2 transition-all duration-300 ease-in-out hover:bg-[#1E4D91] focus:outline-none focus:ring-2 focus:ring-[#3B79C9]'
          onClick={(e) => handleCheck(e)}
        >
          Check Now
        </button>

      </div>
    </form>
  );
};

export default BookForm;
