import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaHome, FaUser, FaBook, FaPhoneAlt , FaRegSun  } from "react-icons/fa";
import { MdDarkMode } from "react-icons/md";
import "../index.css";

const Navbar = ({theme,setTheme}) => {
  

  return (
    <nav className={`shadow-lg z-50 sticky
top-0 px-8 py-5 flex items-center justify-around  h-[5vh]
${theme?"bg-black text-white":"bg-white text-black"}
`}>
        
        <h1 className="text-4xl font-bold text-cyan-400 tracking-wider cursor-pointer text-7xl">
          MyWebsite
        </h1>

       
        <div className="flex items-center gap-15 text-5xl font-semibold">
          <Link
            to="/"
            className="flex items-center gap-2  hover:text-cyan-400 duration-300 hover:scale-110"
          >
            <FaHome />
            Home
          </Link>

          <Link
            to="/about"
            className="flex items-center gap-2  hover:text-cyan-400 duration-300 hover:scale-110"
          >
            <FaUser />
            About
          </Link>

          <Link
            to="/cources"
            className="flex items-center gap-2  hover:text-cyan-400 duration-300 hover:scale-110"
          >
            <FaBook />
            COURCES
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-2  hover:text-cyan-400 duration-300 hover:scale-110"
          >
            <FaPhoneAlt />
            Contact
          </Link>
        </div>

     
        <button className="bg-cyan-500 hover:bg-cyan-400  px-6 py-3 rounded-full text-5xl font-semibold transition duration-300 hover:scale-105 shadow-lg h-[5rem] w-[15rem] ">
          Login
        </button>

        <button onClick={()=>{setTheme(!theme)}} className=" text-[2rem] rounded-[20px] border p-7">
        { theme?<MdDarkMode />:<FaRegSun />}
        </button>
   
    </nav>
  );
};

export default Navbar;