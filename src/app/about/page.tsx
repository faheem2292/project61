import React from "react";

const About = () => {
  return (
    <div className="flex w-full flex-grow flex-col items-center justify-center bg-gradient-to-r from-green-200 to-yellow-200 p-6 text-center">
      <h1 className="text-3xl font-semibold text-green-800">About Me</h1>
      <p className="mt-4 text-gray-700 max-w-lg">
        Hi, I’m a passionate traveler who loves to explore new cultures, foods, and landscapes.
        Through this blog, I aim to inspire others to pack their bags and see the world!
      </p>
    </div>
  );
};

export default About;
