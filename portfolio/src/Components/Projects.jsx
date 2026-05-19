import React from 'react'
import { motion} from 'framer-motion'

const Projects = () => {
  return (
    <motion.div
      initial={{opacity:0, y:50}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.5, ease:"easeOut"}}
      viewport={{once:false}}
    >
      <div className="container mx-auto px-6">
      <h2 className='text-3xl font-bold text-center'>My <span className='text-blue-500'>projects</span></h2>
      <p className='text-gray-400 mb-16 text-1xl text-center pt-3'>My projects along the learning path</p>
      </div>
    </motion.div>
  )
}

export default Projects
