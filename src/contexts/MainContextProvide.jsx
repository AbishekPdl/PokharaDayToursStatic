import React, { createContext, useContext, useState } from "react";
export const StateContext = createContext();

export default function MainContextProvide({children}) {
      const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        guests: 1,
        arrivalDate: '',
        country: '',
        pickup: 'yes',
        specialRequests: ''
      });
      const value = {formData, setFormData}
  return (
    <StateContext.Provider value={value}>
        {children}
    </StateContext.Provider>
  )
}
