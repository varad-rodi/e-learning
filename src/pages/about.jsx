import React from 'react'
import "../index.css";
import { FaArrowRight, FaStop } from "react-icons/fa";

const about = () => {
  return (
    <div className="bg-slate-900 h-[89.1vh] text-white  flex flex-col text-7xl items-center ">
         
                <div className='hero flex justify-center mt-40'>
        <div className='left flex flex-col gap-20 ml-35 w-[40%]'>
                        <h1 className='text-yellow-400 font-extrabold text-[90px] uppercase tracking-widest'>Learn Skills.</h1>
                <h1 className="font-extrabold text-[200px] mt-4 leading-tight">
              Learn Today,
              <br />
              <span className="text-yellow-400">
                Lead Tomorrow.
              </span>
            </h1>
                 <p className="text-gray-400 leading-13 mt-8 text-5xl font-semibold">
              LearnHub is a modern e-learning platform designed to help
              students build real-world skills through high-quality online
              courses taught by industry experts.
            </p>

            <p className="text-gray-400  leading-13 mt-5 text-4xl font-semibold">
              Whether you're a beginner or an experienced learner,
              LearnHub provides flexible learning, certificates,
              hands-on projects, and career guidance.
            </p>
               
                         <div className='button flex gap-40'>
                  <button className='h-[5vh] w-[10vw] bg-yellow-300 rounded-[20px] transition duration-300 hover:scale-105 flex justify-center items-center gap-4'>
                    <p className='text-black text-[3rem] font-bold'>GET STARTED</p>
                    <FaArrowRight className="text-black  self-center" />
                  </button>
      
                  <button className='group h-[5vh] w-[10vw] bg-transparent rounded-[20px] transition duration-300 hover:bg-white hover:scale-105 shadow-lg flex justify-center items-center gap-15 border'>
                    <p className='text-white text-[4rem] font-bold group-hover:text-black'>LETS NOW</p>
                    <FaStop className=" self-center group-hover:text-black group" />
                  </button>
                           </div>
               </div>
                      
                         <div className=' w-[50vw] h-[86rem] mr-8 flex justify-center items-center'>
                           <img src="../photo.jpg" alt="hero" className='rounded-3xl shadow-[0_0_60px_rgba(250,204,21,0.35)] h-full shadow-[0_0px_80px_rgba(34,211,238,0.5)] border-none' />
                         </div>
                     
               
                     </div>
       
                <div className="flex gap-20 mt-60 h-[13vh] bg-white/80 w-[80vw] items-center justify-between p-[13rem] backdrop-blur-[10px] rounded-[30px]">

              <div className=" rounded-2xl p-12 text-center border-r-[8px] border-l-[8px] border-black ml-12">        {/*bg-slate-900*/}
                <h2 className="text-9xl font-bold text-yellow-400">
                  10K+
                </h2>
                <p className="text-black mt-5 text-7xl font-extrabold">
                  Online Students
                </p>
              </div>

              <div className=" rounded-2xl p-12 text-center border-r-[8px] border-l-[8px] border-black">
                <h2 className="text-9xl font-bold text-yellow-400">
                  250+
                </h2>
                <p className="text-black mt-5 text-7xl font-extrabold">
                  Expert Teachers
                </p>
              </div>

              <div className=" rounded-2xl p-12 text-center border-r-[8px] border-l-[8px] border-black">
                <h2 className="text-9xl font-bold text-yellow-400">
                  500+
                </h2>
                <p className="text-black mt-5 text-7xl font-extrabold">
                  Premium Courses
                </p>
              </div>

              <div className=" rounded-2xl p-12 text-center border-r-[8px] border-l-[8px] border-black mr-12">
                <h2 className="text-9xl font-bold text-yellow-400">
                  95%
                </h2>
                <p className="text-black mt-5 text-7xl font-extrabold">
                  Success Rate
                </p>
              </div>

            </div>
            

    </div>
  )
}

export default about