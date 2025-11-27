'use client'
import React from 'react'
import { motion, scale, spring } from "motion/react"

const Animation = () => {
  return (
    <div className='flex justify-center items-center h-screen'>
      
    <motion.div 
        initial={{rotate:0, scale:0}}
        animate = {{rotate:360, scale:2 }}
        whileHover={{scale:1.1, rotate:0}}
        whileTap={{scale:0.95}}
        transition={{ duration: 9, ease:"easeInOut", type:spring }} //repeat: Infinity
        className='size-40 bg-gray-600 rounded-xl'></motion.div>
  
    </div>
  
  )
}

export default Animation