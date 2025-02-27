export const fadeIn = (direction, delay) => {
    return {
      hidden: {
        opacity: 0,
        y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
        x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
        blur:10,
      },
      show: {
        opacity: 1,
        y: 0,
        x: 0,
        blur:0,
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



export const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.5
      }
    }
  };

export const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  };
  
export const formVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  export const titleAnimation = {
    hidden: { opacity: 0, x: -20 },
    show: (i) => ({
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 100, damping: 25, duration: 0.1, delay: i * 0.1 },
    }),
  };

  export const blurVariants = {
    hidden: { filter: "blur(10px)", opacity: 0 },
    visible: { filter: "blur(0px)", opacity: 1, transition: { duration: 0.8 } },
  };
  
