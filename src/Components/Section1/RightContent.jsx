import RightCard from './RightCard'

const RightContent = (props) => {
  console.log(props)
  return (
    <div id='right' className='h-full w-2/3 p-6 flex flex-nowrap gap-10 overflow-x-auto rounded-4xl'>
       {props.user.map(function(elem, idx){
          return <RightCard key={idx} id = {idx+1} img = {elem.img} tag = {elem.tag}/>
       })}

    </div>
  )
}

export default RightContent
