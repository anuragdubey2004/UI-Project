import Navbar from './Navbar'
import Contents from './Contents'

const Section1 = (props) => {
  console.log(props);
  return (
    <div>
      <Navbar />
      <Contents user = {props.user} />
    </div>
  )
}

export default Section1
