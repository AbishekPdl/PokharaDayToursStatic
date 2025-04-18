import React, { useState, useEffect, useRef } from "react";

export default function Unauthorized() {
  const [text, setText] = useState("--ERROR: 401_[UNAUTHORIZED]-");
  const [displayText, setDisplayText] = useState("");
  const [opacity, setOpacity] = useState(0.5);
  const [counter, setCounter] = useState(0);
  const textRef = useRef(null);

  // Function to shuffle characters
  const shuffle = (str) => {
    const caps = str.toUpperCase();
    const char = "1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";

    for (let n = 0; n < caps.length; n++) {
      const calc = Math.floor(Math.random() * char.length);
      if (n === 0) {
        result += counter >= 0 ? caps.charAt(0) : char.charAt(calc);
      }
      if (n >= 1) {
        result += counter >= 0 + n * 2 ? caps.charAt(n) : char.charAt(calc);
      }
    }

    return result;
  };

  // Effect to handle text animation
  useEffect(() => {
    const interval = setInterval(() => {
      const shuffledText = shuffle(text);
      setDisplayText(shuffledText);

      // Update opacity
      setOpacity((prevOpacity) => Math.min(prevOpacity + 1 / (0 + text.length * 2), 1));

      // Increment counter
      setCounter((prevCounter) => prevCounter + 1);
    }, 50);

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, [text, counter]);

  // Reload page on click
  const reload = () => {
    window.location.href = window.location.href;
  };

  return (
    <>
      {/* Grid Section */}
      <div className="grid" data-columns>
        {Array.from({ length: 15 }).map((_, index) => (
          <section key={index} className="block">
            {Array.from({ length: 3 }).map((_, idx) => (
              <p key={idx}>
                <span
                  className={`b${Math.floor(Math.random() * 7)}`}
                  style={{
                    display: "inline-block",
                    marginLeft: "1rem",
                    height: "1.5rem",
                    width: `${Math.floor(Math.random() * 25) + 5}rem`,
                    background: `hsl(${Math.random() * 360}, 50%, 50%)`,
                  }}
                ></span>
              </p>
            ))}
          </section>
        ))}
      </div>

      {/* Error Message Section */}
      <section className="err">
        <div
          ref={textRef}
          id="str"
          onClick={reload}
          style={{
            cursor: "pointer",
            alignSelf: "center",
            width: "680px",
            height: "80px",
            fontSize: "2.5rem",
            color: "#FFF",
            textShadow: `
              -1px 2px 0px #000,
              -2px 3px 0px hsla(0,0%,0%,.8),
              3px 4px 0px hsla(0,0%,0%,.3),
              5px -5px 0px #D24858,
              6px 6px 0px hsla(0,0%,0%,.4)
            `,
            opacity,
            animation: "anim 2.5s infinite ease",
          }}
        >
          {displayText}
        </div>
      </section>
    </>
  );
}