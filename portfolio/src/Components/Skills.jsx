import React from 'react'
import { motion } from 'framer-motion'
import {skills} from '../assets/assets'
const Skills = () => {
  return (
    <motion.div
      initial={{opacity:0, y:50}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:1, ease:'easeOut'}}
      viewport={{once:false, amount:0.2}} /*animation triggers when 20% of the element is visible*/
      id="skills"
      className="py-20 bg-dark-20 0"
    >

      <div className="container mx-auto px-6">
        <h2 className='text-3xl font-bold text-center mb-4'>
          My<span className='text-blue '>Skills</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Technologies and tools I work with.</p>

        <motion.div 
        initial={{opacity:0, y:-50}}
         whileInView={{opacity:1, y:0}}
         transition={{duration:4}}

        className="grid grid-cols-1 md:grid-cols-2 lg:grid-col-3 gap-8 max-w-5xl mx-auto">
          {
            skills.map((skill, index)=>(
              <div key={index} className="bg-dark-300 rounded-2xl p-6  hover:shadow-lg  hover:shadow-[#90EE90] hover:-translate-y-2 transition duration-300 cursor-pointer">
                  <div className='flex text-2xl'>
                    <skill.icon className='text-4xl text-blue-400 mb-3'/>
                    <h3 className='ml-3'>{skill.category}</h3>
                    
                </div>
                <div className='my-3 '>
                  {skill.items.map((item,i)=>(
                    <span key={i} className='bg-dark-400 rounded-full text-sm px-3 py-1 mx-1'>{item.name}</span>
                  ))}
                </div>
              </div>
            ))
          }
        </motion.div>
      </div>


    </motion.div>
  )
}

export default Skills
