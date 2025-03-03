import { useContext } from 'react';
import { RoomInfo } from '../../contexts/RoomContext';
import { kidsList } from '../../constants/data';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';import { BsChevronDown } from 'react-icons/bs';
const KidsDropdown = () => {

  const { kids, setKids } = useContext(RoomInfo);

  return (
    <Menu as='div' className='w-full h-full bg-white relative'>


      <MenuButton className='w-full h-full flex items-center justify-between px-8'>
        {kids === '0 Kid' ? 'No Kid' : kids}
        <BsChevronDown className='text-base text-accent-hover' />
      </MenuButton>


      <MenuItems as='ul' className='bg-white absolute w-full flex flex-col z-40'>
        {
          kidsList.map(({ name }, idx) =>
            <MenuItem
              as='li'
              key={idx}
              onClick={() => setKids(name)}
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

export default KidsDropdown;
