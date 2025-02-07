import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const Loading = () => {
  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="w-full max-w-[150px]">
        <DotLottieReact
          src="https://lottie.host/5d760aff-e563-45f7-a1ca-efc5b97e481a/5o5hoYx0lJ.lottie"
          loop
          autoplay
        />
      </div>
    </div>
  );
};

export default Loading;
