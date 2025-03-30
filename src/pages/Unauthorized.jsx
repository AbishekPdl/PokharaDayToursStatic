import React from "react";
import MainpageWrapper from "../components/MainpageWrapper";
import Kera from "/images/kera.png";
export default function Unauthorized() {
  return (
   
      <div className="flex flex-col items-center justify-center min-h-screen bg-black">
        <div className="p-8 rounded-lg text-center max-w-md  bg-black">
          <img
            src={Kera}
            alt="Unauthorized Access"
            className="w-[300px] mb-6 rounded-full animate-pulse"
          />
          <h1 className="text-4xl font-bold text-yellow-400 mb-2 animate-bounce">
            JANNI VAIS
          </h1>
          <p className="text-yellow-300 mb-4 italic">
            K pais Janni vayera Kera??????
          </p>
          <button
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-6 rounded-full transform transition hover:scale-110"
            onClick={() => window.history.back()}
          >
            Go Back to Safety
          </button>
        </div>
      </div>
   
  );
}
