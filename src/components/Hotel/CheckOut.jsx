import { BsCalendar } from 'react-icons/bs';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../../assets/css/datepicker.css';


const CheckOut = ({endDate, setEndDate, startDate}) => {

  return (
    <div className='relative flex items-center justify-end h-full'>

      <div className='absolute z-10 pr-8'>
        <div><BsCalendar className='text-accent text-base' /> </div>
      </div>
      <DatePicker
        selected={endDate}
        placeholderText="Check Out"
        onChange={(date) => setEndDate(date)}
        minDate={startDate}
        maxDate={startDate ? new Date(startDate.getTime() + 60 * 24 * 60 * 60 * 1000) : null} 
        className="w-full h-full pl-12 sm:pl-16 lg:pl-20 pr-4 focus:outline-none"
        dateFormat="MM/dd/yyyy"
        wrapperClassName="w-full h-full"
        required
      />
    </div>
  );
};

export default CheckOut;
