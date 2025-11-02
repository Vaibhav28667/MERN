import React from 'react'

const Card = ({ title, description }) => {
  return (
    <div className='bg-blue-600 p-10 w-1/2 mx-auto mb-5 rounded-2xl hover:bg-fuchsia-400 transition-all duration-1000 ease-out'>
        <h1 className='text-3xl'>{title}</h1>
        <p>{description}</p>
    </div>
  )
}

export default Card