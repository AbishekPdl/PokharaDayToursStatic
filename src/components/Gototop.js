import React, { useState, useEffect } from 'react';

export default function Gototop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY >= 500);
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const goTopBtn = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div>
      {/* - #GO TO TOP */}
      <a href="#top" className={`go-top ${isVisible ? 'active' : ''}`} onClick={goTopBtn} data-go-top aria-label="Go To Top"> <ion-icon name="chevron-up-outline"></ion-icon>
      </a>
    </div>
  );
}
