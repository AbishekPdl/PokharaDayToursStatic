import { Swiper, SwiperSlide } from 'swiper/react';
import { sliderData } from "../../constants/data";
import { EffectFade, Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HeroSlider = () => {
  return (
    <div className="relative overflow-hidden">
      <Swiper
        modules={[EffectFade, Autoplay, Navigation, Pagination]}
        effect={'fade'}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation={true}
        pagination={{ 
          clickable: true,
          dynamicBullets: true
        }}
        className='heroSlider h-screen max-h-[600px] lg:max-h-[860px] w-full'
      >
        {
          sliderData.map(({ id, title, bg, btnNext }) => (
            <SwiperSlide className='h-full relative flex justify-center items-center' key={id}>
              <div className='z-20 text-white text-center px-4 md:px-8 max-w-6xl mx-auto'>
                <div className='uppercase font-tertiary tracking-[6px] mb-5 opacity-90 text-sm md:text-base'>
                  Just Enjoy & Relax
                </div>
                <h1 className='font-primary text-3xl md:text-5xl lg:text-7xl uppercase tracking-wide max-w-5xl mx-auto leading-tight mb-8 font-bold'>
                  {title}
                </h1>
                <button className='px-8 py-3 md:px-10 md:py-4 bg-primary hover:bg-primary/90 text-white uppercase tracking-wider font-medium transition-all duration-300 text-sm md:text-base rounded-sm'>
                  {btnNext}
                </button>
              </div>
              
              <div className='absolute inset-0 w-full h-full'>
                <img 
                  className='object-cover h-full w-full transition-transform duration-10000 hover:scale-105' 
                  src={bg} 
                  alt={`Slide ${id}`}
                />
              </div>
              
              <div className='absolute inset-0 w-full h-full bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
            </SwiperSlide>
          ))
        }
      </Swiper>
    </div>
  );
};

export default HeroSlider;