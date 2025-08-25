import React from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigaton = useNavigate();
  return (
    <div
      className="px-4 sm:px-20 xl:px-32 relative flex flex-col w-full  
  justify-center items-center bg-[url(gradientBackground.png)] bg-cover min-h-screen bg-no-repeat"
    >
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-semibold mx-auto leading-[1.2]">
          Create amazing content with <br />
          <span className="text-primary">AI tools</span>
        </h1>
        <p>
          Transform your content creation with our suite of premium AI tools.
          <br />
          Write articles, generate images, and enhance your workflow.
        </p>
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={() => {
            navigaton("/ai");
          }}
          className="px-6 py-3 bg-blue-500 text-white font-medium rounded-full transition"
        >
          Start Creating now
        </button>
        <button className="px-6 py-2 bg-white text-black font-medium rounded-full transition">
          Watch demo
        </button>
      </div>
    </div>
  );
}

export default Hero;
