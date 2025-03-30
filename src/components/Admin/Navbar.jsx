import React, { useState, useEffect } from 'react';
import { AiOutlineMenu } from "react-icons/ai";
import { MdKeyboardArrowDown } from "react-icons/md";
import { Tooltip as ReactTooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css'; 
import  { StateContext } from '../../contexts/SuperContextProvider';
import { useContext } from 'react';
import Profile from "/images/Admin/profile.png";

const NavButton = ({ title, customFunc, icon, color }) => (
  <button
    type="button"
    onClick={customFunc}
    className="p-2 rounded-full hover:bg-light-gray"
    style={{ color }}
    data-tip={title}
  >
    {icon}
  </button>
);

const Navbar = () => {
  const { activeMenu, setActiveMenu, screenSize, setScreenSize, currentColor } = useContext(StateContext);
  const [menuTooltip, setMenuTooltip] = useState("Menu");
  const [profileTooltip, setProfileTooltip] = useState("Profile");

  useEffect(() => {
    const handleResize = () => setScreenSize(window.innerWidth);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [setScreenSize]);

  useEffect(() => {
    setActiveMenu(screenSize > 900);
  }, [screenSize, setActiveMenu]);

  return (
    <div className='flex justify-between p-2 md:mx-6 relative'>
      <NavButton
        title={menuTooltip}
        customFunc={() => {
          setActiveMenu(prev => !prev);
          setMenuTooltip(activeMenu ? "Close Menu" : "Menu");
        }}
        color={currentColor}
        icon={<AiOutlineMenu />}
      />

      <div
        className='flex items-center gap-2 cursor-pointer p-1 hover:bg-light-gray rounded-lg'
        data-tip={profileTooltip}
        onMouseEnter={() => setProfileTooltip("View Profile")}
        onMouseLeave={() => setProfileTooltip("Profile")}
      >
        <img className='rounded-full w-20 ' src={Profile} alt='profile' /> {/* Add src attribute when you have a profile image URL */}
        <p>
          <span className='text-gray-400 font-bold ml-2 text-14'>Admin</span>
        </p>
        <MdKeyboardArrowDown className='text-gray-400 text-14' />
      </div>

      <ReactTooltip place="bottom" type="dark" effect="solid" />
    </div>
  );
};

export default Navbar;