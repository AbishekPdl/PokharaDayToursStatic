import React from 'react';
import ReactTooltip from 'react-tooltip';
import { RiLoader2Fill } from 'react-icons/ri';
import 'react-tooltip/dist/react-tooltip.css'; // Import the styles

const Loading = () => {
    return (
        <div className='animate-spin flex h-screen w-screen bg-white justify-center items-center text-5xl'>
            {/* Icon with tooltip */}
            <RiLoader2Fill 
                style={{ color: '#193b80' }} 
                data-tip="Loading..." // Tooltip text
            />
            {/* Tooltip component */}
            <ReactTooltip place="top" type="dark" effect="solid" />
        </div>
    );
};

export default Loading;
