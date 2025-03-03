import { BsCalendar } from 'react-icons/bs';
import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../../assets/css/datepicker.css';


const CheckIn = () => {
  const [startDate, setStartDate] = useState(null);

  return (
    <div className="relative flex items-center justify-end h-full w-full">
      <div className="absolute z-10 pr-8">
        <div>
          <BsCalendar className="text-accent text-base" />
        </div>
      </div>
      <DatePicker
        selected={startDate}
        placeholderText="Check in"
        onChange={(date) => setStartDate(date)}
        className="w-full h-full pl-12 sm:pl-16 lg:pl-20 pr-4 focus:outline-none border border-black"
        dateFormat="MM/dd/yyyy"
        wrapperClassName="w-full h-full border border-black"
      />
    </div>
  );
};

export default CheckIn;


