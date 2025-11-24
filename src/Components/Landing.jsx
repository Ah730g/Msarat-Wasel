import React from 'react';
import Navbar from './Navbar';
import { motion } from 'motion/react';

function Landing() {
  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center h-[calc(100vh)] bg-[#f7f8f9] relative z-30">
        <div className="container px-3 max-sm:mt-[70px]">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="font-bold text-[36px] md:text-[60px] lg:text-[72px] 
          max-w-[1000px] text-center md:leading-18 mx-auto"
          >
            Student's Transport Tracking and Management System
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-[#808ea3] max-w-[800px] text-center mx-auto mt-3.5"
          >
            Be reassured and track the movement of the school bus for your
            children with ease. Our smart tracking system helps parents and
            schools manage student transportation efficiently with real-time
            notifications and safety features.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="flex max-sm:flex-col gap-3 justify-center items-center mt-8"
          >
            <button
              className="group px-8 py-3 rounded-xl text-white bg-primary 
            cursor-pointer hover:opacity-95 text-sm font-semibold flex gap-3 items-center max-sm:w-full max-sm:justify-center"
            >
              Get Started
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-5 font-semibold group-hover:translate-x-1.5 transition"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </button>
            <button
              className="px-8 py-3 rounded-xl bg-[#f7f9fa] 
            cursor-pointer hover:opacity-95 text-sm font-semibold flex gap-3 items-center hover:bg-secondary 
            transition max-sm:w-full max-sm:justify-center max-sm:bg-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-5 font-semibold"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
                />
              </svg>
              Watch Demo
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            viewport={{ once: true }}
            className="flex gap-4 flex-wrap justify-center items-center mt-8"
          >
            <div className="flex gap-3 rounded-xl px-5 py-3 bg-white/50 backdrop-blur-sm shadow-2xl">
              <div className="size-5 rounded-full bg-[#f8dfcb] flex justify-center items-center">
                <span className="size-2 rounded-full bg-primary relative z-10"></span>
              </div>
              <span className="text-sm font-semibold">Live Bus Tracking</span>
            </div>
            <div className="flex gap-3 rounded-xl px-5 py-3 bg-white/50 backdrop-blur-sm shadow-2xl">
              <div className="size-5 rounded-full bg-[#f8dfcb] flex justify-center items-center">
                <span className="size-2 rounded-full bg-primary relative z-10"></span>
              </div>
              <span className="text-sm font-semibold">Live Bus Tracking</span>
            </div>
            <div className="flex gap-3 rounded-xl px-5 py-3 bg-white/50 backdrop-blur-sm shadow-2xl">
              <div className="size-5 rounded-full bg-[#f8dfcb] flex justify-center items-center">
                <span className="size-2 rounded-full bg-primary relative z-10"></span>
              </div>
              <span className="text-sm font-semibold">Live Bus Tracking</span>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default Landing;
