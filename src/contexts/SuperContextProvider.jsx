import React, { createContext, useContext, useState } from "react";
import { ToastContainer } from "react-toastify";
export const StateContext = createContext();

const initialState = {
    userProfile: false,  // Keep only what you need
};
export default function SuperContextProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    guests: 1,
    arrivalDate: "",
    country: "",
    pickup: "yes",
    specialRequests: "",
  });
  const [activeMenu, setActiveMenu] = useState(true);
  const [isClicked, setIsClicked] = useState(initialState);
  const [screenSize, setScreenSize] = useState(undefined);
  const [currentColor, setCurrentColor] = useState("#03C9D7");
  const [currentMode, setCurrentMode] = useState("Light");
  const [themeSettings, setThemeSettings] = useState(false);

  const setMode = (e) => {
    setCurrentMode(e.target.value);
    localStorage.setItem("themeMode", e.target.value);
    setThemeSettings(false);
  };

  const setColor = (color) => {
    setCurrentColor(color);
    localStorage.setItem("colorMode", color);
    setThemeSettings(false);
  };

  const handleClick = (clicked) => {
    setIsClicked({ [clicked]: true });
  };
  const value = { formData, setFormData, accessToken, setAccessToken, activeMenu,
    setActiveMenu,
    isClicked,
    setIsClicked,
    handleClick,
    screenSize,
    setScreenSize,
    currentMode,
    currentColor,
    themeSettings,
    setThemeSettings,
    setColor,
    setMode, };
  return (
    <StateContext.Provider value={value}>
      {children}
      <ToastContainer />
    </StateContext.Provider>
  );
}
