import React, { useState } from 'react'
import "../index.css";
import { FaArrowRight, FaStop } from "react-icons/fa";
{/*bg-slate-900 */ }
const home = ({ theme, setTheme }) => {
  const [hide, setHide] = useState('true')
  const [add, setAdd] = useState(0)

  return (
    <div className={`h-[89.1vh]   flex text-7xl ${theme ?"bg-slate-900 text-white": "bg-white text-black"}
`}>


      <div className='hero flex justify-between mt-40'>
        <div className='left flex flex-col gap-20 ml-35 w-[40%]'>
          <span className="bg-cyan-500/20 text-cyan-400 px-5 py-2 rounded-full text-sm font-semibold w-[60rem] h-[5rem] flex justify-center items-center text-[2rem]">
            🚀 Best Online Learning Platform
          </span>
          <h1 className='font-extrabold text-[200px]'>Learn Skills.</h1>
          <h1 className='font-extrabold text-[200px]'>Advance Your</h1>
          <h1 className='font-extrabold text-[200px] text-yellow-300'>Future</h1>
          <p className='leading-[6rem] text-[50px]'>Access high-quality courses from experts and learn at your own pace.
            Anytime, anywhere. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum vero optio cupiditate molestiae molestias aliquid explicabo, accusamus iste voluptatibus itaque minima fugiat</p>

          <div className='button flex gap-40'>
            <button className='h-[5vh] w-[10vw] bg-yellow-300 rounded-[20px] transition duration-300 hover:scale-105 flex justify-center items-center gap-4'>
              <p className='text-black text-[3rem] font-bold'>HOW IT WORKS</p>
              <FaArrowRight className="text-black  self-center" />
            </button>

            <button className='group h-[5vh] w-[10vw] bg-transparent rounded-[20px] transition duration-300 hover:bg-white hover:scale-105 shadow-lg flex justify-center items-center gap-15 border'>
              <p className='text-[4rem] font-bold group-hover:text-black'>Explore More</p>
              <FaStop className=" self-center group-hover:text-black group" />
            </button>
          </div>

        <div className="flex gap-8 mt-10">
          <button
            onClick={() => { setHide(!hide) }}
            className="group w-[40rem] h-[1rem] overflow-hidden px-20 py-19 rounded-2xl bg-cyan-500 text-white text-[3rem] font-bold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(6,182,212,0.8)] flex items-center justify-center"
          >
            <span className="relative z-10 ">
              {hide ? "📊 Hide Stats" : "📊 Show Stats"}
            </span>

            <div className="absolute inset-0 bg-cyan-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>
          </button>

              <button
    onClick={() => { setAdd(add + 1) }}
    className="group relative w-[40rem] h-[1rem] overflow-hidden px-20 py-19 rounded-2xl bg-emerald-500 text-white text-[3rem] font-bold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(34,197,94,0.8)] flex items-center justify-center"
  >
    <span className="relative z-10">
      👨‍🎓 Students +1
    </span>

    <div className="absolute inset-0 bg-emerald-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>
  </button>

        <button
    onClick={() => { setAdd(0), setHide(true), setTheme(true) }}
    className="group relative px-20 py-19 overflow-hidden w-[40rem] h-[1rem] rounded-2xl bg-red-500 text-white text-[2rem] font-bold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(239,68,68,0.8)] flex items-center justify-center"
  >
    <span className="relative z-10">
      🔄 Reset
    </span>

    <div className="absolute inset-0 bg-red-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>
  </button>
</div>

          <div className={`mt-14 flex gap-52
              ${hide ? "block" : "hidden"}`}>

            <div>
              <h2 className="text-8xl font-extrabold text-cyan-400">10K+</h2>
              <p className="text-gray-400 text-[90px] font-extrabold">Courses</p>
            </div>

            <div>
              <h2 className="text-8xl font-bold text-cyan-400 font-extrabold">50K+</h2>
              <p className="text-gray-400 text-[90px] font-extrabold">Students</p>
            </div>

            <div>
              <h2 className="text-8xl font-bold text-cyan-400 font-extrabold">50{add}+</h2>
              <p className="text-gray-400 text-[90px] font-extrabold">Experts</p>
            </div>
          </div>

        </div>
        <div className=' w-[50vw] h-[90%] mr-8'>
          <img src="../photo.jpg" alt="hero" className=' h-full shadow-[0_0px_80px_rgba(34,211,238,0.5)] border-none flex justify-center items-center' />
        </div>


      </div>


    </div>
  )
}

export default home