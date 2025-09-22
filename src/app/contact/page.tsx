import React from "react";

const Contact = () => {
  return (
    <div className="flex w-full flex-grow flex-col items-center justify-center bg-gradient-to-r from-pink-200 to-red-200 p-6 text-center">
      <h1 className="text-3xl font-semibold text-red-800">Contact Me</h1>
      <p className="mt-4 text-gray-700">
        Have questions or want to collaborate? Reach out at:
      </p>
      <a 
        href="mailto:travelblog@example.com" 
        className="mt-3 inline-block bg-red-600 text-white px-5 py-2 rounded-lg shadow hover:bg-red-700"
      >
        travelblog@example.com
      </a>
    </div>
  );
};

export default Contact;
