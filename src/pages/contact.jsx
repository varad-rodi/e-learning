import React from 'react'
import "../index.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const contact = () => {
  return (
    <section className="bg-slate-950 min-h-screen py-80 text-white  flex flex-col  items-center">
      <div className="w-[200rem] px-8 h-[20rem]  ">

        <div className="text-center mb-16 text-[20rem]">
          <h1 className="text-9xl font-bold">
            Contact <span className="text-yellow-400">Us</span>
          </h1>

          <p className="text-gray-400 mt-5 text-lg max-w-2xl mx-auto ">
            Have questions about our courses? We'd love to hear from you.
            Fill out the form below or contact us directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14">

          <div className="bg-slate-900 rounded-3xl p-10 shadow-lg h-[100rem] flex flex-col gap-60">

            <h2 className="text-9xl font-bold mt-10 ">
              Get In Touch
            </h2>

            <div className="space-y-8 flex flex-col gap-20">

              <div className="flex items-center gap-5">
                <div className="bg-yellow-400 p-4 rounded-full text-black text-6xl">
                  <FaPhoneAlt />
                </div>

                <div className='flex flex-col gap-4'>
                  <h3 className="text-7xl font-semibold">Phone</h3>
                  <p className=" text-4xl text-gray-400">+91 9552483393</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-yellow-400 p-4 rounded-full text-black text-6xl">
                  <FaEnvelope />
                </div>

                <div className='flex flex-col gap-4' >
                  <h3 className="text-7xl font-semibold">Email</h3>
                  <p className="text-4xl text-gray-400">
                   Varadrodi@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-yellow-400 p-4 rounded-full text-black text-6xl">
                  <FaMapMarkerAlt />
                </div>

                <div className='flex flex-col gap-4'>
                  <h3 className="text-7xl font-semibold">Address</h3>
                  <p className=" text-4xl text-gray-400">
                    Paithan, Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-yellow-400 p-4 rounded-full text-black text-6xl">
                  <FaClock />
                </div>

                <div className='flex flex-col gap-4'>
                  <h3 className="text-7xl font-semibold">
                    Working Hours
                  </h3>
                  <p className="text-4xl text-gray-400">
                    Monday - Saturday (9 AM - 6 PM)
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div className="bg-slate-900 rounded-3xl p-10 shadow-lg flex flex-col gap-60">

            <h2 className="text-9xl font-bold mt-10">
              Send Message
            </h2>

            <form className="space-y-6 flex flex-col gap-20">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-slate-800 p-4 rounded-xl outline-none focus:border-2 border-yellow-400 h-[8rem] text-5xl font-extrabold"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-slate-800 p-4 rounded-xl outline-none focus:border-2 border-yellow-400 h-[8rem] text-5xl font-extrabold"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-slate-800 p-4 rounded-xl outline-none focus:border-2 border-yellow-400 h-[8rem] text-5xl font-extrabold"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full bg-slate-800 p-4 rounded-xl outline-none focus:border-2 border-yellow-400 resize-none h-[8rem] text-5xl font-extrabold"
              ></textarea>

            <div className='flex justify-center'>
              <button className="bg-yellow-400 hover:bg-yellow-300 text-black text-6xl font-extrabold px-10 py-4 rounded-xl transition duration-300 hover:scale-105 h-[8rem] w-[50rem]">
                Send Message
              </button>
              </div>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
};

export default contact;