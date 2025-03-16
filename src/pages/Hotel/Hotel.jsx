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
      <Room/>
    </div>
    </MainpageWrapper>

  );
};

export default Hotel;
