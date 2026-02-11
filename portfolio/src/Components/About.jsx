import React from 'react'
import { motion } from 'framer-motion'
import {aboutInfo} from '../assets/assets.js'


const About = () => {
  return (
    <motion.div
    initial={{opacity:0, y:55 }}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1, ease:'easeOut', delay:0.3}}
    viewport={{}} 
    id="about" className="py-20 bg-dark-200min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1f1f1f] via-[#2f2f2f] to-[#1f1f1f]"
    >
      <div className="container mx-auto px-6">
        {/**Heading */}
        <h2 className="text-4xl font-bold  gap-3 text-center mt-0 mb-9 ">About<span className="text-blue-500">Me</span></h2>
        

        {/**Left+right */}
        <div className="flex flex-col md:flex-row items-start gap-12 ">

          {/**Left */}
            <div className="md:w-1/2 flex justify-center md:justify-center pl-35 md:pl-0">
             <div className="relative mx-auto w-64 h-64 md:w-96 md:h-96 ">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-grey-500 to-green opacity-40"></div>
              <motion.img
               whileInView={{y:[0,-20,0]}} 
                transition={{duration:0.5, repeat:2,
                      repeatType:"loop", ease:"easeInOut"
                    }}
                     viewport={{ once: true }} 
              className="relative rounded-full w-full h-full object-cover animate-pulse" src={aboutInfo[0].image} alt=""/>
             </div>
          </div>
            
          {/**Right */}
        <div className=" md:w-1/2 flex justify-center">
               <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, ease: "easeOut", delay:0.2 }}
            viewport={{ }}
          >
                <p className="text-grey-400 mx-auto mb-16 text-22 max-w-5xl text-center mt-11 md:text-left bg-gradient-to-r from-[#1g1g1g] via-[#2g2g2g] to-[#1g1g1g] rounded-2xl p-6 shadow-lg shadow-black/40  hover:scale-105 hover:shadow-2xl">I am a BSc (Hons)
                 Software Engineering student with experience in building frontend and full-stack academic projects. I have worked with React
                  for frontend development and ASP.NET for backend APIs, along with basic database integration. I enjoy learning new technologies, improving my practical skills, and collaborating in team environments. I am currently seeking internship opportunities to gain real-world industry experience.</p>
            </motion.div>
            </div>

        {/*mindset*/}
      </div>
      <div className="flex flex-wrap justify-between gap-6">
            <motion.div 
             initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 2, ease: "easeOut", delay:0.2 }}
            className="bg-dark-100 p-6 rounded-xl shadow-lg md:flex-row max-w-[260px] w-full shadow-lg shadow-black/40 hover:scale-105 hover:shadow:2xl hover:shadow-[#90EE90]">
              
              <h3 className="text-green-500 text-lg text-bold mb-2">🏔️Nature Lover</h3>
              <p className="text-grey-200 text-1xl mb-4 ">Finding peace in trees, hills, mountains, and rivers</p>
            </motion.div> 

              <motion.div 
              initial={{opacity:0, y:100}}
              whileInView={{opacity:1, y:0}}
              transition={{duration:2, ease:"easeOut"}}
              className="bg-dark-100 p-6 rounded-xl shadow-lg md:flex-row max-w-[260px] w-full shadow-lg shadow-black/40 hover:scale-105 hover:shadow:2xl hover:shadow-[#90EE90]">
              <h3 className="text-green-500 text-lg text-bold mb-2">🚶Traveller Mindset</h3>
              <p className="text-grey-200 text-1xl mb-4 ">Always exploring, learning, and growing</p>
            </motion.div> 

              <motion.div 
              initial={{opacity:0, x:50}}
              whileInView={{opacity:1, x:0}}
              transition={{duration:2, ease:"easeOut"}}
              className="bg-dark-100 p-6 rounded-xl shadow-lg md:flex-row max-w-[260px] w-full shadow-lg shadow-black/40 hover:scale-105 hover:shadow:2xl hover:shadow-[#90EE90]">
              <h3 className="text-green-500 text-lg text-bold mb-2">🎯Calm Builder</h3>
              <p className="text-grey-200 text-1xl mb-4 ">Creating with focus, patience, and attention to detail</p>
            </motion.div> 
          </div>
      </div>
      
    </motion.div>
  )
}

export default About
