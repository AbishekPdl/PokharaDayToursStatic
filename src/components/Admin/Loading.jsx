import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const Loading = () => {
  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="w-full max-w-[150px]">
        <DotLottieReact
          src="https://lottie.host/b599694e-17fe-4693-8753-33cd343fe1f9/s213J0jVbb.lottie"
          loop
          autoplay
        />
      </div>
    </div>
  );
};

export default Loading;
