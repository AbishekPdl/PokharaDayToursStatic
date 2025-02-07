export const fadeIn = (direction, delay) => {
    return {
      hidden: {
        opacity: 0,
        y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
        x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
      },
      show: {
        opacity: 1,
        y: 0,
        x: 0,
        transition: {
          type: "spring",
          stiffness: 100,
          damping: 25,
          duration: 1.0,
          delay: delay,
        },
      },
    };
  };
  