import React, { useState } from 'react'
import axios from 'axios';

const Footer = () => {
  const [name, setname] = useState("")
  const [email, setemail] = useState("")
  const [number, setnumber] = useState("")
  const [mes, setmes] = useState("")

  const apii = async() => {
    await axios.post('https://jsonplaceholder.typicode.com/posts', {
      name: name,
      email: email,
      number: number,
      mes: mes,
    })
    .then((res) => {
      alert("Message Sent Successfully! 🎉");

      setname("");
      setemail("");
      setnumber("");
      setmes("");
    })
    .catch((err) => {
      alert("Something went wrong. Please try again!");
    });
  };

  return (
    <div className='w-full bg-pink-100 mt-16 shadow-xl flex flex-wrap justify-around items-start p-6 lg:p-24`'>
      
      <div className='w-full lg:w-[50%] flex flex-col justify-evenly mb-10 lg:mb-0'>
        <h2 className='text-4xl lg:text-[48px] font-bold mb-4 lg:mb-6'>Karachi, Pakistan</h2>
        
        <p className='text-base lg:text-[20px] mb-6'>
          Ready to grow your business locally or globally? <br/>
          <strong>Code Nexus Digital</strong> crafts powerful websites and digital strategies that help brands stand out.
          <br/>
          From <strong>ecommerce</strong> to <strong>SEO</strong> and <strong>branding</strong>, we build for results.
          <br/><br/>
          <em className='text-gray-500'>Let’s connect — your digital success starts here.</em>
        </p>

        <div className='flex flex-col space-y-3 max-w-[400px]'>
          <a href='mailto:info@codenexusdigital.com' className='text-[20px]'>info@codenexusdigital.com</a>
          <a href='tel:+9213456778' className='text-[20px]'>+92 134 567 78</a>
          <p className='text-[20px]'>Dastagir Rd, Federal B Area Block 15 Gulberg Town, Karachi</p>
          <button className='w-full lg:w-[270px] h-[52px] rounded-3xl bg-yellow-500 text-[20px] mt-2'>
            Chat On WhatsApp
          </button>
        </div>
      </div>

      <div className='w-full lg:w-[45%] flex justify-center'>
        <div className='w-full max-w-[500px] h-auto rounded-2xl shadow-xl bg-white p-6 lg:p-12 flex flex-col justify-evenly'>

          <input 
            value={name} 
            onChange={(e)=>setname(e.target.value)} 
            type="text" 
            placeholder='Enter Name' 
            className='outline-none w-full h-12 bg-pink-100 rounded-xl pl-4 mb-4'
          />

          <input 
            value={email} 
            onChange={(e)=>setemail(e.target.value)} 
            type="text" 
            placeholder='Your Email' 
            className='outline-none w-full h-12 bg-pink-100 rounded-xl pl-4 mb-4'
          />

          <input 
            value={number} 
            onChange={(e)=>setnumber(e.target.value)} 
            type="text" 
            placeholder='Subject' 
            className='outline-none w-full h-12 bg-pink-100 rounded-xl pl-4 mb-4'
          />

          <textarea 
            value={mes} 
            onChange={(e)=>setmes(e.target.value)} 
            placeholder='Message' 
            className='outline-none w-full h-40 bg-pink-100 rounded-xl pl-4 pt-2 mb-4 resize-none'>
          </textarea>

          <button 
            onClick={apii} 
            className='w-full h-12 bg-yellow-400 text-[16px] rounded-xl'
          >
            Send Message
          </button>
        </div>
      </div>

    </div>
  )
}

export default Footer
