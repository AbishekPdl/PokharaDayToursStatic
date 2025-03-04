import BookForm from '../../components/Hotel/BookForm';
import HeroSlider from '../../components/Hotel/HeroSlider';
import Rooms from '../../components/Hotel/Rooms';
import CheckIn from '../../components/Hotel/CheckIn';
import AdultsDropdown from '../../components/Hotel/AdultsDropdown';
import KidsDropdown from '../../components/Hotel/KidsDropdown';
import CheckOut from '../../components/Hotel/CheckOut';
import MainpageWrapper from '../../components/MainpageWrapper';

const Hotel = () => {
  return (
    <MainpageWrapper>
          <div>
      <HeroSlider />
      <div className='container mx-auto relative'>
        <div className='bg-accent/20 mt-4 p-4 lg:absolute lg:left-0 lg:right-0 lg:p-0 lg:-top-12 lg:z-30 lg:shadow-xl'>
          <BookForm />
        </div>
        </div>
      <Rooms />
    </div>
    </MainpageWrapper>

  );
};

export default Hotel;
