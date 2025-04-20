import React, { useState, useEffect, useRef } from "react";

export default function Unauthorized() {
  // State for text animation
  const [primaryError] = useState("ERROR: 401 UNAUTHORIZED");
  const [secondaryError] = useState("ACCESS DENIED: INVALID CREDENTIALS");
  const [displayText, setDisplayText] = useState("");
  const [opacity, setOpacity] = useState(0.5);
  const [counter, setCounter] = useState(0);
  const [glitchIntensity, setGlitchIntensity] = useState(1);
  
  // Refs
  const containerRef = useRef(null);
  
  // Function to create glitch effect on text
  const glitchText = (text) => {
    const charset = "1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";
    const intensity = Math.sin(counter * 0.05) * 0.5 + 0.5; // Pulsing intensity
    
    for (let i = 0; i < text.length; i++) {
      // Calculate if this character should be glitched
      const shouldGlitch = Math.random() > 0.5 + (counter * 0.01 % 0.3);
      
      if (shouldGlitch && intensity > 0.7) {
        // Insert a random character
        result += charset.charAt(Math.floor(Math.random() * charset.length));
      } else {
        // Keep original character if counter has progressed enough to reveal it
        result += counter >= i * 3 ? text.charAt(i) : charset.charAt(Math.floor(Math.random() * charset.length));
      }
    }
    
    return result;
  };
  
  // Handle glitch animation
  useEffect(() => {
    const interval = setInterval(() => {
      // Choose text based on counter to alternate between primary and secondary error messages
      const textToGlitch = counter % 800 < 400 ? primaryError : secondaryError;
      setDisplayText(glitchText(textToGlitch));
      
      // Update opacity for fade-in effect
      if (counter < 100) {
        setOpacity(prev => Math.min(prev + 0.02, 1));
      }
      
      // Randomly adjust glitch intensity
      if (counter % 50 === 0) {
        setGlitchIntensity(Math.random() * 2 + 0.5);
      }
      
      // Increment counter
      setCounter(prev => prev + 1);
    }, 30);
    
    return () => clearInterval(interval);
  }, [primaryError, secondaryError, counter]);
  
  // Generate grid of glitchy elements for background
  const generateGridElements = () => {
    return Array.from({ length: 40 }).map((_, index) => {
      const width = `${Math.floor(Math.random() * 16) + 4}%`;
      const height = `${Math.floor(Math.random() * 2) + 1}rem`;
      const left = `${Math.floor(Math.random() * 90)}%`;
      const top = `${Math.floor(Math.random() * 90)}%`;
      const opacity = Math.random() * 0.5 + 0.1;
      const delay = Math.random() * 5;
      const duration = Math.random() * 3 + 2;
      
      return (
        <div
          key={index}
          className="absolute bg-gray-200 dark:bg-gray-700"
          style={{
            width,
            height,
            left,
            top,
            opacity,
            animation: `pulse ${duration}s ease-in-out ${delay}s infinite alternate`,
          }}
        />
      );
    });
  };

  // Handle reload on click
  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-gray-900 flex items-center justify-center">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-30">
        {generateGridElements()}
      </div>
      
      {/* Static/noise overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* Error code */}
        <div className="mb-8">
          <h1 
            className="text-6xl font-mono text-red-500 font-bold tracking-wider cursor-pointer transition-all duration-300"
            style={{
              textShadow: `
                0 0 5px rgba(239, 68, 68, 0.5),
                0 0 10px rgba(239, 68, 68, 0.3),
                0 0 20px rgba(239, 68, 68, 0.1)
              `,
              opacity,
              transform: `translate(${Math.sin(counter * 0.01) * 4}px, ${Math.cos(counter * 0.01) * 4}px)`,
            }}
            onClick={handleReload}
          >
            {displayText}
          </h1>
        </div>
        
        {/* Glitch bars */}
        <div className="relative h-2 w-64 mx-auto mb-8 overflow-hidden">
          <div 
            className="absolute h-full bg-red-500"
            style={{ 
              width: `${50 + Math.sin(counter * 0.05) * 40}%`,
              left: `${Math.sin(counter * 0.03) * 10}%`,
              opacity: 0.8,
            }}
          />
          <div 
            className="absolute h-full bg-blue-500" 
            style={{ 
              width: `${30 + Math.cos(counter * 0.05) * 20}%`,
              left: `${60 + Math.cos(counter * 0.02) * 30}%`,
              opacity: 0.6,
            }}
          />
        </div>
        
        {/* Instructions */}
        <p 
          className="text-gray-400 font-mono mt-4 text-lg tracking-wide"
          style={{
            opacity: opacity * 0.8,
            animation: "fadeInOut 4s infinite alternate",
          }}
        >
          Click to retry
        </p>
      </div>
      
      {/* Animated effects */}
      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 0.1; }
          100% { opacity: 0.5; }
        }
        
        @keyframes fadeInOut {
          0% { opacity: 0.3; }
          50% { opacity: 0.7; }
          100% { opacity: 0.3; }
        }
        
        @keyframes glitchHorizontal {
          0% { transform: translate(0); }
          20% { transform: translate(-5px, 0); }
          40% { transform: translate(5px, 0); }
          60% { transform: translate(-2px, 0); }
          80% { transform: translate(2px, 0); }
          100% { transform: translate(0); }
        }
      `}</style>
      
      {/* Glitch overlay effect */}
      {Array.from({ length: 3 }).map((_, i) => (
        <div 
          key={i}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(${Math.random() * 360}deg, transparent 30%, rgba(255,255,255,0.05) 40%, rgba(255,255,255,0.05) 60%, transparent 70%)`,
            animation: `glitchHorizontal ${0.5 + i * 0.2}s cubic-bezier(.25,.46,.45,.94) ${i * 0.1}s infinite`,
            opacity: Math.sin(counter * 0.01 + i) * 0.05 + 0.05,
            zIndex: 5,
          }}
        />
      ))}
    </div>
  );
}