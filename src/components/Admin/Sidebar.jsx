import React, {useState} from 'react';
import { Link, NavLink } from "react-router-dom";
import { MdDashboard, MdOutlineCancel } from "react-icons/md";
import { AiOutlinePieChart } from "react-icons/ai";
import { FaBus, FaHotel, FaBox, FaUser} from "react-icons/fa";
import { MdAdd, MdEdit } from "react-icons/md";
import { useStateContext } from "../../contexts/ContextProvider";
import { FaChevronDown } from 'react-icons/fa';
const Sidebar = () => {
  const { activeMenu, setActiveMenu, screenSize, currentColor } = useStateContext();
  const [showVendor, setShowVendor]= useState(false); 
  const [showBookings, setBookings] = useState(false);
  const [showPackage, setPackage] = useState(false);
  const [showPages, setPages] = useState(false);
  

  const handleCloseSideBar = () => {
    if (activeMenu && screenSize <= 900) setActiveMenu(false);
  };

  const activeLink = 'flex items-center gap-5 pl-4 pt-3 pb-2.5 rounded-lg text-white text-md m-2';
  const normalLink = 'hover:ease-in hover:scale-x-110 duration-150 flex items-center gap-5 pl-4 pt-3 pb-2.5 rounded-lg text-md text-gray-700 dark:text-gray-200 dark:hover:text-black hover:bg-light-gray m-2';

// console.log(showVendor);

  return (
    <div className='ml-3 h-screen md:overflow-hidden overflow-auto md:hover:overflow-auto pb-10'>
      {activeMenu && (
        <>
          {/* Sidebar Header */}
          <div className='flex justify-between items-center'>
            <Link
              to='/'
              onClick={handleCloseSideBar}
              className='items-center gap-3 ml-3 mt-4 flex text-xl font-extrabold tracking-tight dark:text-white text-slate-900'
            >
              <span className="text-2xl font-extrabold text-blue-700 tracking-wide leading-tight uppercase transition-all duration-300 ease-in-out hover:text-blue-500 font-[Poppins]">
                Pokhara Day <br /> <span className="text-orange-500">Tours and Travels</span>
              </span>
            </Link>
            <button
              data-tooltip-id="close-menu-tooltip"
              data-tooltip-content="Close Menu"
              type='button'
              onClick={() => setActiveMenu((prevActiveMenu) => !prevActiveMenu)}
              className='text-xl rounded-full p-3 hover:bg-light-gray mt-4 block md:hidden'
            >
              <MdOutlineCancel />
            </button>
          </div>

          {/* Dashboard Section */}
          <div className='mt-10'>
            <p className='text-gray-400 m-3 mt-4 uppercase'>Dashboard</p>
            <NavLink
              to='/dashboard'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="dashboard-tooltip"
              data-tooltip-content="Dashboard"
            >
              <MdDashboard />
              <span>Dashboard</span>
            </NavLink>
          </div>


          {/* Manage Vendors Section */}
          <div>
            <div className='flex justify-between w-full items-center pr-2' onClick={()=>setShowVendor(prev=>!prev)}>
            <p className='text-gray-400 m-3 mt-4 uppercase'>Manage Vendors</p>
            <FaChevronDown className={`${showVendor ?'text-orange-700 ':'rotate-180 text-gray-400'} transition-all duration-500 text-xl `}/>
            </div>
            <div className={`w-full ${showVendor ? 'max-h-[300px]' : 'max-h-0'} overflow-hidden transition-all duration-500`}>
            <NavLink 
              to='/my-vendor'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="my-vendor-tooltip"
              data-tooltip-content="My Vendor"
            >
              <FaUser />
              <span>My Vendor</span>
            </NavLink>

            <NavLink
              to='/create-vendor'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="create-vendor-tooltip"
              data-tooltip-content="Create Vendor"
            >
              <MdAdd />
              <span>Create Vendor</span>
            </NavLink>
            
            <NavLink
              to='/edit-vendor'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="edit-vendor-tooltip"
              data-tooltip-content="Edit Vendor"
            >
              <MdEdit />
              <span>Edit Vendor</span>
            </NavLink>
            </div>
          </div>
          



          {/* Bookings Section */}
          <div>
          <div className='flex justify-between w-full items-center pr-2' onClick={()=>setBookings(prev=>!prev)}>
            <p className='text-gray-400 m-3 mt-4 uppercase'>Bookings</p>
            <FaChevronDown className={`${showBookings ?'text-orange-700 ':'rotate-180 text-gray-400'} transition-all duration-500 text-xl `}/>
            </div>

            <div className={`w-full ${showBookings ? 'max-h-[300px]' : 'max-h-0'} overflow-hidden transition-all duration-500`}>
            <NavLink
              to='/bus-booking'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="bus-booking-tooltip"
              data-tooltip-content="Bus Booking"
            >
              <FaBus />
              <span>Bus Booking</span>
            </NavLink>
            <NavLink
              to='/hotel-booking'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="hotel-booking-tooltip"
              data-tooltip-content="Hotel Booking"
            >
              <FaHotel />
              <span>Hotel Booking</span>
            </NavLink>
            <NavLink
              to='/package-booking'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="package-booking-tooltip"
              data-tooltip-content="Package Booking"
            >
              <FaBox />
              <span>Package Booking</span>
            </NavLink>

            </div>
          </div>


          {/* My Packages Section */}
          <div>
          <div className='flex justify-between w-full items-center pr-2' onClick={()=>setPackage(prev=>!prev)}>
            <p className='text-gray-400 m-3 mt-4 uppercase'>Packages</p>
            <FaChevronDown className={`${showPackage ?'text-orange-700 ':'rotate-180 text-gray-400'} transition-all duration-500 text-xl `}/>
            </div>

            <div className={`w-full ${showPackage ? 'max-h-[300px]' : 'max-h-0'} overflow-hidden transition-all duration-500`}>

            <NavLink
              to='/packages'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="custom-packages-tooltip"
              data-tooltip-content="Custom Packages"
            >
              <FaBox />
              <span>Packages</span>
            </NavLink>
            <NavLink
              to='/hotel-packages'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="hotel-packages-tooltip"
              data-tooltip-content="Hotel Packages"
            >
              <FaHotel />
              <span>Hotel</span>
            </NavLink>
            <NavLink
              to='/bus-packages'
              onClick={handleCloseSideBar}
              className={({ isActive }) => isActive ? activeLink : normalLink}
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })}
              data-tooltip-id="bus-packages-tooltip"
              data-tooltip-content="Bus Packages"
            >
              <FaBus />
              <span>Bus</span>
            </NavLink>


            </div>

          </div>


          {/* Pages Section */}
          <div>
          <div className='flex justify-between w-full items-center pr-2' onClick={()=>setPages(prev=>!prev)}>
            <p className='text-gray-400 m-3 mt-4 uppercase'>Pages</p>
            <FaChevronDown className={`${showPages ?'text-orange-700 ':'rotate-180 text-gray-400'} transition-all duration-500 text-xl`}/>
            </div>

            <div className={`w-full ${showPages ? 'max-h-[500px]' : 'max-h-0'} overflow-hidden transition-all duration-500`}>
            <NavLink 
              to='/add-package' 
              onClick={handleCloseSideBar} 
              className={({ isActive }) => isActive ? activeLink : normalLink} 
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })} 
              data-tooltip-id="add-package-tooltip"
              data-tooltip-content="Add Package"
            >
              <MdAdd />
              <span>Add Package</span>
            </NavLink>
            <NavLink 
              to='/edit-package' 
              onClick={handleCloseSideBar} 
              className={({ isActive }) => isActive ? activeLink : normalLink} 
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })} 
              data-tooltip-id="edit-package-tooltip"
              data-tooltip-content="Edit Package"
            >
              <MdEdit />
              <span>Edit Package</span>
            </NavLink>
            <NavLink 
              to='/add-bus' 
              onClick={handleCloseSideBar} 
              className={({ isActive }) => isActive ? activeLink : normalLink} 
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })} 
              data-tooltip-id="add-bus-tooltip"
              data-tooltip-content="Add Bus"
            >
              <MdAdd />
              <span>Add Bus</span>
            </NavLink>
            <NavLink 
              to='/edit-bus' 
              onClick={handleCloseSideBar} 
              className={({ isActive }) => isActive ? activeLink : normalLink} 
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })} 
              data-tooltip-id="edit-bus-tooltip"
              data-tooltip-content="Edit Bus"
            >
              <MdEdit />
              <span>Edit Bus</span>
            </NavLink>
            <NavLink 
              to='/add-hotel' 
              onClick={handleCloseSideBar} 
              className={({ isActive }) => isActive ? activeLink : normalLink} 
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })} 
              data-tooltip-id="add-hotel-tooltip"
              data-tooltip-content="Add Hotel"
            >
              <MdAdd />
              <span>Add Hotel</span>
            </NavLink>
            <NavLink 
              to='/edit-hotel' 
              onClick={handleCloseSideBar} 
              className={({ isActive }) => isActive ? activeLink : normalLink} 
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })} 
              data-tooltip-id="edit-hotel-tooltip"
              data-tooltip-content="Edit Hotel"
            >
              <MdEdit />
              <span>Edit Hotel</span>
            </NavLink>

            </div>

          </div>

          {/* Charts Section */}
          <div>
            <p className='text-gray-400 m-3 mt-4 uppercase'>Charts</p>
            <NavLink 
              to='/pie-chart' 
              onClick={handleCloseSideBar} 
              className={({ isActive }) => isActive ? activeLink : normalLink} 
              style={({ isActive }) => ({ backgroundColor: isActive ? currentColor : '' })} 
              data-tooltip-id="pie-chart-tooltip"
              data-tooltip-content="Pie Chart"
            >
              <AiOutlinePieChart />
              <span>Pie Chart</span>
            </NavLink>
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;
