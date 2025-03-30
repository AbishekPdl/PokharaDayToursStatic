import React from 'react';
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { MdOutlineCancel } from 'react-icons/md';
import SuperContextProvider, { StateContext } from '../../contexts/SuperContextProvider';
import { useContext } from 'react';

const UserProfile = () => {
  const { currentColor, handleClick } = useContext(StateContext);

  return createPortal(
    <motion.div
      className="nav-item absolute right-1 top-16 bg-gray-100 dark:bg-[#42464D] p-8 rounded-lg w-96"
      initial={{ opacity: 0, y: '5%' }}
      animate={{ opacity: 1, y: '-0.1%' }}
    >
      <div className="flex justify-between items-center">
        <p className="font-semibold text-lg dark:text-gray-200">User Profile</p>
        <button
          type='button'
          onClick={() => handleClick('')}
          style={{
            color: currentColor,
            borderRadius: '50%'
          }}
          className='text-2xl p-3 hover:drop-shadow-xl hover:bg-light-gray'
        >
          <MdOutlineCancel />
        </button>
      </div>
      <div className="flex justify-center items-center mt-6 border-color border-b-1 pb-6">
        <img
          className="rounded-full h-24 w-24"
          src="your-image-url-here" // Replace with the image URL you want to use
          alt="user-profile"
        />
      </div>
      <div>
        {/* Add any other content you'd like to display here */}
      </div>
    </motion.div>, document.body
  );
};

export default UserProfile;
