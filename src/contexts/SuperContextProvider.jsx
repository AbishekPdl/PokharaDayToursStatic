import React, { createContext, useContext, useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
export const StateContext = createContext();
import axios from "axios";
const initialState = {
  userProfile: false, // Keep only what you need
};
export default function SuperContextProvider({ children }) {
  const [token, setToken] = useState(null);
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
  const [pageReload, setPageReload] = useState(true);

  useEffect(() => {
    const response = async () => {
      try {
        const refreshToken = localStorage.getItem("refreshToken");

        // Call the refresh token endpoint
        const response = await axios.post(
          "http://localhost:8086/api/auth/refresh",
          {
            refreshToken: refreshToken,
          }
        );
        // Store the new access token
        const { accessToken } = response.data;
        localStorage.setItem("accessToken", accessToken);
        setToken(accessToken);
        // console.log(response);
      } catch (error) {
        console.log(error);
        setPageReload(false);
      } finally {
        setPageReload(false);
      }
    };
    response();
  }, []);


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
  const value = {
    formData,
    setFormData,
    token,
    setToken,
    activeMenu,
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
    setMode,
    pageReload
  };
  return (
    <StateContext.Provider value={value}>
      {children}
      <ToastContainer />
    </StateContext.Provider>
  );
}
