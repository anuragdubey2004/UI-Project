import React from 'react'
import LeftText from './LeftText'
import LeftArrow from './LeftArrow'

const LeftContent = () => {
  return (
    <div className='flex flex-col justify-between h-full w-1/3 py-10 px-5'>
        <LeftText />
        <LeftArrow />
    </div>
  )
}

export default LeftContent
