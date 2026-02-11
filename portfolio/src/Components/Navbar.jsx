 import React from 'react'
 import {FaBars, FaXmark} from 'react-icons/fa6'; 
 import { useState } from 'react';
 const Navbar = () => {

  const [showMenu, setShowMenu]= useState(false);


   return (
     <nav className='fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm px-4 py-8 shadow-lg'>
      <div className='container md:mx-auto flex justify-between items-center'>
        <div>
          <a href="#" className="text-3xl font-bold text-white">
            Neera
            <span className="text-blue">Khatri</span>
          </a>
        </div>

        <div className="hidden md:flex space-x-10">
          <a href ="#home" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>Home</span>
            <span className="absolute left-0 bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#about" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>About</span>
            <span className ="absolute left-0 bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a> 
             <a href="#skills" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>Skills</span>
            <span className ="absolute left-0 bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a> 
              <a href="#projects" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>Projects</span>
            <span className ="absolute left-0 bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a> 
              <a href="#contact" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>Contact</span>
            <span className ="absolute left-0 bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/*Mobile Button*/}
        <div className='md:hidden'>
          {
            showMenu?
            <FaBars onClick={()=>setShowMenu(!showMenu)}className ='text-2xl cursor-pointer'/>:
            <FaXmark onClick={()=>setShowMenu(!showMenu)} className="text-2xl cursor-pointer"/>
          }
              
            </div>
      </div>

      {/*Mobile Menus*/}

      {
        showMenu && (
          <div className="md:hidden mt-4 bg-dark-300 p-4 h-screen rounded-lg flex flex-col space-y-4 text-center justify-center">
            <a onClick={()=>setShowMenu(!showMenu)} href ="#home" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>Home</span>
          </a>
          <a onClick={()=>setShowMenu(!showMenu)}  href="#about" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>About</span>
          </a> 
             <a onClick={()=>setShowMenu(!showMenu)} href="#skills" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>Skills</span>
          </a> 
              <a onClick={()=>setShowMenu(!showMenu)} href="#projects" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>Projects</span>
          </a> 
              <a onClick={()=>setShowMenu(!showMenu)} href="#contact" className="relative text-white/800 transition duration-300 hover:text-purple group">
            <span>Contact</span>
          </a>
          </div>
        )
      }
    
     </nav>
   )
 }
 
 export default Navbar
 