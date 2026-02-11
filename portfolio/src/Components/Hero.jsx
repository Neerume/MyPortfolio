import React from 'react'
import { motion } from 'framer-motion'
import {assets} from '../assets/assets.js'
const Hero = () => {
  return (
    <motion.div
    initial={{opacity:0, y:50 }}
    whileInView={{opacity:1, y:0}}
    transition={{duration:0.6, ease:'easeOut'}}
    viewport={{once:true}} 
    id='home'
    className="min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]"
    >
      <div className="container md:mx-25 px-6 flex flex-col md:flex-row items-center justify-between">

      {/**Left hand side content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 md:whitespace-nowrap">Hi, I'm  <span className="text-blue"> Neera Khatri</span></h1>
         <h2 className="text-2xl md:text:4xl font-semibold mb-6 typewriter">BSc (Hons) Software Engineering Student</h2>
        <p className="text-lg text-grey-300">Motivated software engineering student with hands-on experience in frontend and full-stack academic projects. I enjoy building clean, responsive interfaces and learning new technologies through real projects.</p>
             <div className="flex space-x-4 " >
            <a href="#projects" className="bg-blue-400 rounded-lg font-medium px-4 py-3 hover:bg-green-700  mx-3 my-4 transition">View Work</a>
            <a href="#contact" className="border-blue border-2 rounded-lg font-medium hover:bg-green-700 py-3 px-5 my-4 transition ">Contact Me</a>
          </div>
          </div>

      {/**Right hand side content */}
      <div className="md:w-1/2  flex justify-center md:ml-45">
      <div className="relative w-64 h-64 md:w-80 md:h-80">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue to-green opacity-70">
          <motion.img
          animate={{y:[0,-20,0]}}
          transition={{duration:4, repeat:Infinity,
            repeatType:"loop", ease:"easeInOut"
          }}
          className="relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover z-10 animate-float "
           src={assets.profileImg} alt="profile"/>

        </div>
      </div>
      </div>
       
      </div>
      
    </motion.div>
  )
}

export default Hero
