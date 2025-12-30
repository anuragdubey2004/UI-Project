import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Contents = (props) => {
  return (
    <div className='h-[90vh] w-full flex justify-between gap-10 pb-16 pt-6'>
        <LeftContent />
        <RightContent user = {props.user}/>
    </div>
  )
}

export default Contents

