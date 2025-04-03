import React from 'react';
import { MdOutlineCancel } from "react-icons/md";
import { StateContext } from '../../contexts/SuperContextProvider';
import { useContext } from 'react';

const ThemeSettings = () => {
  const { setColor, setMode, currentMode, currentColor, setThemeSettings } = useContext(StateContext);

  return (
    <div 
      onClick={() => setThemeSettings(false)} 
      className="fixed inset-0 z-50 bg-black bg-opacity-50 backdrop-blur-sm flex justify-end"
    >
      <div 
        onClick={(e) => e.stopPropagation()} 
        className={`w-96 h-full ${currentMode === 'Dark' ? 'bg-gray-800' : 'bg-white'} shadow-xl transform transition-all duration-300 ease-in-out`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
            <p className="font-semibold text-xl text-gray-800 dark:text-gray-200">Theme Settings</p>
            <button
              type="button"
              onClick={() => setThemeSettings(false)}
              className="text-2xl p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors"
            >
              <MdOutlineCancel />
            </button>
          </div>

          {/* Theme Options */}
          <div className="p-6 space-y-6 flex-1 overflow-y-auto">
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-4">Theme Mode</h3>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="light"
                    name="theme"
                    value="Light"
                    className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700"
                    onChange={setMode}
                    checked={currentMode === 'Light'}
                  />
                  <label 
                    htmlFor="light" 
                    className="ml-3 block text-md font-medium text-gray-700 dark:text-gray-300"
                  >
                    Light Mode
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="dark"
                    name="theme"
                    value="Dark"
                    className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700"
                    onChange={setMode}
                    checked={currentMode === 'Dark'}
                  />
                  <label 
                    htmlFor="dark" 
                    className="ml-3 block text-md font-medium text-gray-700 dark:text-gray-300"
                  >
                    Dark Mode
                  </label>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ThemeSettings;