import React from 'react'
import { CornerDownRight } from 'lucide-react'

const Navbar = () => {
  return (
    <div className='py-10 px-25 flex justify-between'>
       <h4 className='bg-black text-white p-3 rounded-full font-medium tracking-wider'> TARGET AUDIENCE </h4>
       <button className='bg-gray-400 p-3 flex rounded-full font-semibold tracking-wider '> <CornerDownRight className='mr-2'/> DIGITAL BANKING PLATFORM </button>
    </div>
  )
}

export default Navbar
