import React, { useState, useEffect } from 'react';
import { AiOutlineMenu, AiOutlineLogout } from "react-icons/ai";
import { Tooltip as ReactTooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css'; 
import { StateContext } from '../../contexts/SuperContextProvider';
import { useContext } from 'react';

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
  const { activeMenu, setActiveMenu, screenSize, setScreenSize, currentColor, setToken } = useContext(StateContext);
  const [menuTooltip, setMenuTooltip] = useState("Menu");
  const [logoutTooltip, setLogoutTooltip] = useState("Logout");

  useEffect(() => {
    const handleResize = () => setScreenSize(window.innerWidth);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [setScreenSize]);

  useEffect(() => {
    setActiveMenu(screenSize > 900);
  }, [screenSize, setActiveMenu]);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setToken(null);

  };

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
        className='flex items-center gap-2 cursor-pointer p-1 hover:bg-gray-300 rounded-lg'
        onClick={handleLogout}
        data-tip={logoutTooltip}
        onMouseEnter={() => setLogoutTooltip("Logout")}
        onMouseLeave={() => setLogoutTooltip("Logout")}
      >
        <p>
          <span className='text-gray-500 font-bold ml-2 text-20'>LOGOUT</span>
        </p>
        <AiOutlineLogout size= {30} className=' text-red-500' />
      </div>
      <ReactTooltip place="bottom" type="dark" effect="solid" />
    </div>
  );
};

export default Navbar;