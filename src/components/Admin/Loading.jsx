import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const Loading = () => {
  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="w-full max-w-[150px]">
        <DotLottieReact
          src="https://lottie.host/6e0ca452-72a2-489a-91bd-1771e311c3df/O57rU5HdpH.lottie"
          loop
          autoplay
        />
      </div>
    </div>
  );
};

export default Loading;
