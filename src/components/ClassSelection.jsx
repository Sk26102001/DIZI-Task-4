
import React from "react";

export default function ClassSelection() {
  const juniorClasses = ["Class 5", "Class 6", "Class 7", "Class 8"];
  const seniorClasses = ["Class 9", "Class 10"];
  const seniorSecondaryClasses = ["Class 11 Science", "Class 11 Commerce"];

  return (
    <div className="bg-gradient-to-r from-red-400 to-green-400 min-h-screen flex justify-center py-6 px-4 lg:px-12">
      <div className="max-w-6xl w-full">

        {/* Banner */}
        <div className="bg-blue-900 rounded-lg text-white p-6 lg:p-10 mb-6 flex flex-col lg:flex-row items-center lg:items-center gap-6 lg:gap-12">
          
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl">
              Achieve Your JEE Aim With Us!
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold my-2 bg-gradient-to-r from-purple-500 to-purple-300 bg-clip-text text-transparent">
              JEE BATCHES
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl border border-white rounded-full px-4 py-1 inline-block mb-4">
              FOR CLASS 11TH, 12TH, JEE & DROPPERS
            </p>
            <br />
            <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-md text-sm sm:text-base md:text-lg lg:text-xl hover:bg-green-400 transition">
              EXPLORE BATCHES!
            </button>
          </div>

          {/* Image */}
          <div className="flex-shrink-0 w-56 sm:w-60 md:w-72 lg:w-[25rem] relative">
            <div className="absolute inset-0 rounded-full bg-purple-400 blur-2xl opacity-40"></div>
            <img
              src="./jee-removebg-preview.png"
              alt="JEE Banner"
              className="relative w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">
          Crack CBSE Classes with{" "}
          <span className="text-purple-600 font-semibold">Tutstar</span>
        </h2>
        <p className="text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl mb-6">
          Over 10 crore learners trust us for Online coaching
        </p>

        {/* Junior Classes */}
        <p className="text-sm sm:text-base md:text-lg text-gray-500 mb-2">Junior Classes</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 lg:gap-4 mb-4">
          {juniorClasses.map((cls) => (
            <button
              key={cls}
              className="border border-black rounded-lg px-4 py-2 text-sm sm:text-base lg:text-lg font-medium hover:bg-blue-600 hover:text-white transition"
            >
              {cls}
            </button>
          ))}
        </div>

        {/* Senior Classes */}
        <p className="text-sm sm:text-base md:text-lg text-gray-500 mb-2">Senior Classes</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 lg:gap-4 mb-4">
          {seniorClasses.map((cls) => (
            <button
              key={cls}
              className="border border-black rounded-lg px-4 py-2 text-sm sm:text-base lg:text-lg font-medium hover:bg-blue-600 hover:text-white transition"
            >
              {cls}
            </button>
          ))}
        </div>

        {/* Senior Secondary Classes */}
        <p className="text-sm sm:text-base md:text-lg text-gray-500 mb-2">Senior Secondary Classes</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 lg:gap-4">
          {seniorSecondaryClasses.map((cls) => (
            <button
              key={cls}
              className="border border-black rounded-lg px-4 py-2 text-sm sm:text-base lg:text-lg font-medium hover:bg-blue-600 hover:text-white transition"
            >
              {cls}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}




