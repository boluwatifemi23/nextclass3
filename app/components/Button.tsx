// import React from 'react'
"use client"

const Button = ({text}: {text: string}) => {
  return (
    <div>
        <button className='rounded-lg cursor-pointer hover:bg-amber-400 duration-700 transition-all px-4 py-2 hover:py-3 hover:px-6 text-white bg-teal-300 font-medium border-none '>{text}</button>
    </div>
  )
}

export default Button