import React from "react";
import {
  FaSearch,
  FaBookOpen,
  FaUsers,
  FaGraduationCap,
  FaStar,
} from "react-icons/fa";

const Courses = () => {
  return (
    <section className="bg-slate-950 min-h-screen text-white py-16 px-10 ">

      <div className="w-screen mx-auto  ">

      <div className="flex justify-between items-center ml-50 mt-50">
       <div>
        <p className="text-cyan-400 uppercase tracking-wider font-extrabold text-[100px]">
          OUR COURSES
        </p>

        <h1 className=" font-bold mt-4 font-extrabold text-[200px]">
          Explore Top Courses
        </h1>

        <p className="text-gray-400 text-3xl mt-5 leading-9 max-w-9xl mt-12">
          Discover high-quality courses from industry experts.
          Learn at your own pace and build your future.
        </p>
    </div>

        <div className="grid grid-cols-4 gap-19 mt-14 mr-50">

          <div className="bg-slate-900 rounded-3xl p-8 text-center hover:scale-105 duration-300 h-[30rem] w-[40rem] flex flex-col justify-center">
            <FaBookOpen className="text-cyan-400 text-9xl mx-auto mb-5" />
            <h2 className="text-8xl font-bold">120+</h2>
            <p className="text-gray-400 mt-3 text-7xl font-extrabold">Courses</p>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-center hover:scale-105 duration-300 h-[30rem] w-[40rem] flex flex-col justify-center">
            <FaUsers className="text-cyan-400 text-9xl mx-auto mb-5" />
            <h2 className="text-8xl font-bold">50K+</h2>
            <p className="text-gray-400 text-7xl font-extrabold mt-3">Students</p>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-center hover:scale-105 duration-300 h-[30rem] w-[40rem] flex flex-col justify-center">
            <FaGraduationCap className="text-cyan-400 text-9xl mx-auto mb-5" />
            <h2 className="text-8xl font-bold">500+</h2>
            <p className="text-gray-400 text-7xl font-extrabold mt-3">Instructors</p>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-center hover:scale-105 duration-300 h-[30rem] w-[40rem] flex flex-col justify-center">
            <FaStar className="text-yellow-400 text-9xl mx-auto mb-5" />
            <h2 className="text-8xl font-bold">4.8</h2>
            <p className="text-gray-400 text-7xl font-extrabold mt-3">Average Rating</p>
          </div>

        </div>
</div>
      

        <div className="grid grid-cols-4 gap-6 mt-44 ml-30">

          <div className="col-span-2 flex items-center bg-slate-900 rounded-xl px-5 w-[100rem] h-[8rem]">

            <FaSearch className="text-gray-400 text-5xl ml-10" />

            <input
              type="text"
              placeholder="Search courses..."
              className="w-full bg-transparent outline-none px-4 py-5 text-3xl"
            />

          </div>

          <select className="bg-slate-900 rounded-xl px-5 py-5 text-[50px] outline-none px-5 w-[50rem] h-[8rem] font-extrabold">
            <option>All Categories</option>
            <option>Web Development</option>
            <option>Programming</option>
            <option>UI/UX Design</option>
          </select>

          <select className="bg-slate-900 rounded-xl px-5 py-5 text-[50px] outline-none px-5 w-[50rem] h-[8rem] font-extrabold">
            <option>Sort : Popular</option>
            <option>Newest</option>
            <option>Price : Low to High</option>
            <option>Price : High to Low</option>
          </select>

        </div>


<div className="flex gap-94 mt-54 justify-center items-center">

  
  <div className="bg-slate-900 rounded-2xl overflow-hidden hover:scale-105 duration-300 shadow-lg h-[35vh] w-[65rem]">
    <img src="https://i.pinimg.com/736x/35/23/7b/35237b71b5a926c82446fd96baee4b7c.jpg" className="h-136 w-full object-cover" alt="" />

    <div className="p-6 mt-9">
      <span className="text-cyan-400 text-[40px] font-bold ">Web Development</span>

      <h2 className="text-6xl font-bold mt-9">
        React.js Complete Guide
      </h2>

      <p className="text-yellow-400 mt-9 text-5xl">
        ⭐⭐⭐⭐⭐ 4.8
      </p>

      <div className="flex justify-between items-center mt-9">
        <p className="text-gray-400 text-5xl font-bold">John Smith</p>

        <h3 className="text-cyan-400 text-7xl font-bold">
          ₹499
        </h3>
      </div>
    </div>
  </div>


  <div className="bg-slate-900 rounded-2xl overflow-hidden hover:scale-105 duration-300 shadow-lg h-[35vh] w-[65rem]">
    <img src="https://i.pinimg.com/1200x/ba/81/6b/ba816bc13451be06b9d5d524da7c2fdd.jpg" className="h-136 w-full object-cover" alt="" />

    <div className="p-6 mt-9">
      <span className="text-cyan-400 text-[40px] font-bold ">Backend</span>

      <h2 className="text-6xl font-bold mt-9">
        Node.js & Express
      </h2>

      <p className="text-yellow-400 mt-9 text-5xl">
        ⭐⭐⭐⭐⭐ 4.9
      </p>

      <div className="flex justify-between items-center mt-9">
        <p className="text-gray-400 text-5xl font-bold">David Miller</p>

        <h3 className="text-cyan-400 text-7xl font-bold">
          ₹599
        </h3>
      </div>
    </div>
  </div>

 

  <div className="bg-slate-900 rounded-2xl overflow-hidden hover:scale-105 duration-300 shadow-lg h-[35vh] w-[65rem]">
    <img src="https://i.pinimg.com/736x/6d/16/a3/6d16a301e656ab223942728e9e293e8b.jpg" className="h-136 w-full object-cover" alt="" />

    <div className="p-6 mt-9">
      <span className="text-cyan-400 text-[40px] font-bold ">Programming</span>

      <h2 className="text-6xl font-bold mt-9">
        Python for Beginners
      </h2>

      <p className="text-yellow-400 mt-9 text-5xl">
        ⭐⭐⭐⭐⭐ 4.9
      </p>

      <div className="flex justify-between items-center mt-9">
        <p className="text-gray-400 text-5xl font-bold">Sarah Johnson</p>

        <h3 className="text-cyan-400 text-7xl font-bold">
          ₹399
        </h3>
      </div>
    </div>
  </div>


  <div className="bg-slate-900 rounded-2xl overflow-hidden hover:scale-105 duration-300 shadow-lg h-[35vh] w-[65rem]">
    <img src="https://i.pinimg.com/736x/9e/19/6a/9e196a574a247fbc15bd5564caacab97.jpg" className="h-136 w-full object-cover" alt="" />

    <div className="p-6 mt-9">
      <span className="text-cyan-400 text-[40px] font-bold ">Full Stack</span>

      <h2 className="text-6xl font-bold mt-9">
        MERN Stack Course
      </h2>

      <p className="text-yellow-400 mt-9 text-5xl">
        ⭐⭐⭐⭐⭐ 4.8
      </p>

      <div className="flex justify-between items-center mt-9">
        <p className="text-gray-400 text-5xl font-bold">Michael Brown</p>

        <h3 className="text-cyan-400 text-7xl font-bold">
          ₹699
        </h3>
      </div>
    </div>
  </div>

</div>

      </div>

    </section>
  );
};

export default Courses;