import BookForm from '../../components/Hotel/BookForm';
import HeroSlider from '../../components/Hotel/HeroSlider';
import Rooms from '../../components/Hotel/Rooms';
import MainpageWrapper from '../../components/MainpageWrapper';
import Room from '../../components/Hotel/Room';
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
      <Room/>
    </div>
    </MainpageWrapper>

  );
};

export default Hotel;
