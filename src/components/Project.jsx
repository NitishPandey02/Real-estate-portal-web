import React, { useEffect, useState } from 'react'
import { assets ,ProjectsData } from '../assets/assets'
import { motion } from 'motion/react'


function Project() {
    const [index ,setIndex]=useState(0)
    const [showCard ,setShowCard] =useState(1)
    useEffect(()=>{
        const updateCard=()=>{
            if(window.innerWidth>=1024 ){
                setShowCard(ProjectsData.length);
            }else{
                setShowCard(1)
            };}
            updateCard();
            window.addEventListener('resize',updateCard);
            return ()=> window.removeEventListener('resize',updateCard)
        
    },[])

    const nextProject=()=>{
        setIndex((prevIndex)=> (prevIndex +1) % ProjectsData.length)
    }
        const prevProject=()=>{
        setIndex((prevIndex)=> (prevIndex === 0 ? ProjectsData.length -1 : prevIndex - 1)) 
    }
  return (
    <motion.div 
     initial={{opacity:0,x:-200 }}
       transition={{duration:2}}
       whileInView={{opacity:1,x:0}}
       viewport={{once:true}}   
    className=' container mx-auto py-4 pt-10 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden  ' id='Projects'>
      <h1 className='text-2xl sm:text-4xl text-center font-bold mb-2'>Project <span className='underline underline-offset-4 decoration-1 under font-light'>Completed</span></h1>
      <p className='text-center text-gray-700 mb-8 max-w-80 mx-auto'>Crafting Spaces, Building Legacies-Explore Our Portfolio</p>
      {/* // button */}
      <div className='flex justify-end items-center mb-8'>
        <button onClick={prevProject} className='p-3 bg-gray-200 rounded  mr-2' aria-label='Previous-Project'>
            <img src={assets.left_arrow} alt="Previous" />
        </button>
        <button onClick={nextProject} className='p-3 bg-gray-200 rounded  ml-2' aria-label='Next-Project'>
            <img src={assets.right_arrow} alt="Next" />
        </button>
      </div>
      {/* projects cards */}
      <div className='overflow-hidden'>
        <div className='flex gap-5 transition-transform duration-500 ease-in-out' style={{transform: `translateX(-${(index * 100) / showCard}%)`}}>
            {ProjectsData.map((project,index)=>(
                <div className='relative flex-shrink-0 w-full sm:w-1/4' key={index}>
                    <img src={project.image} alt={project.title} className='w-80 h-auto mb-14' />
                    <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                        <div className='flex flex-col bg-white w-50 px-4 py-2 shadow-md'>
                        <h2 className='text-xl  font-semibold text-gray-800'>{project.title}</h2>
                        <p className='text-gray-500 text-sm'>{project.price} <span>|</span> {project.location}</p>
                        </div>

                    </div>
                </div>
            ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Project
