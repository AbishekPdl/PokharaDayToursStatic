import React from "react";
import { FiSettings } from "react-icons/fi";
import { Tooltip } from "react-tooltip";
import { Navbar, Sidebar, ThemeSettings } from "../../components/Admin";
import { StateContext } from "../../contexts/SuperContextProvider";
import { useContext } from "react";
export default function AdminWrapper({ children }) {
      const {
        activeMenu,
        themeSettings,
        setThemeSettings,
        handleClick,
        currentColor,
        currentMode,
      } = useContext(StateContext);
    
  return (
    <div className={currentMode === "Dark" ? "dark" : ""}>
      <div className="flex relative dark:bg-main-dark-bg ">
        <div className="fixed right-4 bottom-4" style={{ zIndex: "1000" }}>
          <button
            type="button"
            className="text-3xl p-3 hover:drop-shadow-xl hover:bg-light-gray text-white"
            style={{ background: currentColor, borderRadius: "50%" }}
            onClick={() => setThemeSettings(true)}
            data-tooltip-id="settings-tooltip"
          >
            <FiSettings />
          </button>
          <Tooltip id="settings-tooltip" place="top" content="Settings" />
        </div>

        {activeMenu ? (
          <div className="w-60 fixed sidebar dark:bg-secondary-dark-bg bg-white z-50">
            <Sidebar />
          </div>
        ) : (
          <div className="w-0 dark:bg-secondary-dark-bg">
            <Sidebar />
          </div>
        )}

        <div
          className={`dark:bg-main-dark-bg bg-main-bg min-h-screen w-full overflow-hidden
            ${activeMenu ? "md:ml-56" : "flex-2"}`}
        >
          <div className="fixed md:static bg-main-bg dark:bg-main-dark-bg navbar w-full">
            <Navbar />
          </div>

          <div onClick={() => handleClick("")}>
            {themeSettings && <ThemeSettings />}
         
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
