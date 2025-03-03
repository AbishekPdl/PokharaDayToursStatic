import { useContext } from 'react';
import { BsChevronDown } from 'react-icons/bs';
import { adultsList } from '../../constants/data';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react';
import { RoomInfo } from '../../contexts/RoomContext';
const AdultsDropdown = () => {

  const { adults, setAdults } = useContext(RoomInfo);


  return (
    <Menu as='div' className='w-full h-full bg-white relative'>


      <MenuButton className='w-full h-full flex items-center justify-between px-8'>
        {adults}
        <BsChevronDown className='text-base text-accent-hover' />
      </MenuButton>


      <MenuItems as='ul' className='bg-white absolute w-full flex flex-col z-40'>
        {
          adultsList.map(({ name }, idx) =>
            <MenuItem
              as='li'
              key={idx}
              onClick={() => setAdults(name)}
              className='border-b last-of-type:border-b-0 h-10 hover:bg-accent hover:text-white w-full flex items-center justify-center cursor-pointer'
            >
              {name}
            </MenuItem>
          )
        }
      </MenuItems>


    </Menu>
  );
};

export default AdultsDropdown;
