import { Link } from "react-router-dom";
import React from 'react'
import "../index.css";
import { FaHome, FaSearch } from "react-icons/fa";

const NotFound = () => {
  return (
    <section className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="text-center max-w-3xl">

        <h1 className=" md:text-[380px] font-extrabold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
          404
        </h1>

        <h2 className="text-7xl font-bold text-white mt-4">
          Oops! Page Not Found
        </h2>


        <p className="text-gray-400 text-xl mt-6 leading-8">
          The page you're looking for doesn't exist or has been moved.
          Please check the URL or return to the homepage.
        </p>

    
        <div className="flex justify-center gap-6 mt-10 flex-wrap">

          <Link
            to="/"
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 h-[6rem] w-[18rem] text-4xl"
          >
            <FaHome />
            Go Home
          </Link>

          <Link
            to="/cources"
            className="flex items-center gap-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 h-[6rem] w-[21rem] text-3xl"
          >
            <FaSearch />
            Explore Courses
          </Link>

        </div>

        <div className="mt-16">
          <img
            src="https://cdn-icons-png.flaticon.com/512/755/755014.png"
            alt="404 Illustration"
            className="w-64 mx-auto opacity-90"
          />
        </div>

      </div>
    </section>
  );
};

export default NotFound;