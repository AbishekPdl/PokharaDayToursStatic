import React from "react";
import MainpageWrapper from "../components/MainpageWrapper";
import Kera from "/images/kera.png";
export default function Unauthorized() {
  return (
   
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-200">
    <div className="p-8 rounded-lg text-center max-w-md flex justify-center items-center">
      <img
        src={Kera}
        alt="Unauthorized Access"
        className="w-[300px] mb-6 rounded-full animate-bounce"
      />
      <h1 className="text-4xl font-bold text-red-600 mb-2 animate-bounce">
        JANNI VAIS
      </h1>
    </div>
    <div className="scroll-pt-10">
    <p className="text-red-400 mb-4 italic">
        Teai vaye ra kera paies
      </p>
      <button
        className="bg-red-500 hover:bg-red-600 text-black flex font-bold py-2 px-6 rounded-full transform transition hover:scale-110"
        onClick={() => window.history.back()}
      >
        Go Back to Safety
      </button>
    </div>
  </div>
   
  );
}
