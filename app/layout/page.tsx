import React from 'react'
import Button from '../components/Button'

const page = () => {
  return (
    <div>
        <h3 className='text-4xl text-center font bold md:text-sm lg:text-4xl'>Layout here</h3>

        <div className='flex flex-col md:flex-row justify-evenly mt-10 lg:mt-20 gap-4gap-4 flex-wrap items-center'>
        <div className='min-w-40 size-40 bg-slate-400'></div>
        <div className='min-w-40 h-46 size-40 bg-slate-900'></div>
        <div className='min-w-40 size-40 bg-slate-400'></div>
        <div className='min-w-40 size-40 bg-slate-400'></div>
        <div className='min-w-40 size-40 bg-slate-900'></div>
        <div className='min-w-40 size-40 bg-slate-400'></div>
        <div className='min-w-40 size-40 bg-slate-400'></div>
        <div className='min-w-40 size-40 bg-slate-900'></div>
        <div className='min-w-40 size-40 bg-slate-400'></div>
        </div>

        <div>
            <h3 className='text-blue-800 text-5xl my-20 text-center'>GRID</h3>

            <div className='grid grid-cols-6 gap-4'>
                <div className='border h-40'></div>
                <div className='border h-40'></div>
                <div className='border h-40 col-span-2 col-start-4'></div>
                <div className='border h-40'></div>
                <div className='border h-40 col-span-4 col-start-2'></div>
            </div>

            <div className='p-20'>
                <input type="text" className='px-4 py-2 rounded-lg rounded-tr-3xl border-4 border-gray-300 focus:border-gray-800 transition outline-none placeholder:text-blue-400 border-x-4' placeholder='Username'/>
            </div>
            
            <Button text={"Register"}/>
        </div>
        
    </div>
  )
}

export default page