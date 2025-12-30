import { MoveRight } from 'lucide-react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-5'>
        <h2 className='bg-gray-100 h-14 w-14 text-center pt-3 font-bold text-2xl rounded-full'>{props.id}</h2>
        <p className='text-gray-100 font-medium leading-relaxed tracking-wide mt-85'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque ipsum nisi ducimus eum consequatur voluptatum iure explicabo. Animi, consectetur recusandae? Necessitatibus quos iusto doloremque odit facilis vero aut qui temporibus.</p>
        <div className='flex justify-between mt-18'>
          <h3 className='bg-blue-600 rounded-full p-3 font-medium tracking-widest text-white'>{props.tag}</h3>
          <MoveRight className='bg-blue-600 rounded-full h-10 w-15 text-white font-light'/>
        </div>
    </div>
  )
}

export default RightCardContent
