import React from 'react'
import { Link } from 'react-router-dom';

const Cardd = (props) => {
  return (
    <>
    <div className='w-[300px] shadow-xl h-[350px] flex justify-center rounded mb-4 hover:shadow-2xl '>
        <div className='w-[265px] h-[300px] flex flex-col justify-around mt-12'>
        <h3 className='text-[26px] font-bold'>{props.title}</h3>
         <p className='text-grey-500'>{props.detail}</p>
<Link to="/About">  <button className='w-[130px] h-[40px] rounded-[20px] text[15px] bg-yellow-500 cursor-pointer'>view Details</button>
</Link>
        </div>
    </div>
    </>
  )
}
export default Cardd;
