import React from 'react'
import lg from "./assets/lg.png"
const Carddd = (props) => {
  return (
    <>
    <div className='h-[250px] w-[250px] m-auto rounded-2xl shadow-2xl hover:shadow-3xl '>
        <div className='h-[200px] w-[210px] flex flex-col justify-between m-auto mt-6 cursor-pointer'>
         <img className='w-[50px] h-[50px]' src={lg} alt="" />
         <h3 className='text-[20px] font-bold'>{props.name}</h3>
         <p className='text-[16px] text-grey-500'>{props.abt}</p>
        </div>
    </div>
    </>
  )
}
export default Carddd;