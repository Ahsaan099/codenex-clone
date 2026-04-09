import React from 'react';
import hro from './assets/hro.webp';
import tw from './assets/tw.png';
import Card from './Card';
import Cardd from './Cardd';
import Carddd from './Carddd';


const Home = (props) => {
  return (
    <div className="container w-[80%] mx-auto px-4">

      <div className="flex flex-col lg:flex-row min-h-[480px] items-center justify-center lg:justify-between mt-10">
        <div className="w-full lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0">
          <h1 className='text-[20px] md:text-[24px] font-bold mb-4'>
            Grow your Business with Pakistan Top<br/> website and digital marketing expert
          </h1>
          <h2 className='text-gray-700 mb-4'>
            At CodeNexus Digital — Pakistan’s Best Digital Marketing Company, we help businesses grow online with custom website development, powerful SEO services, and strategic digital marketing solutions. Whether you need a professional website, want to boost your online visibility, or launch a successful eCommerce store, our expert team is here to bring your vision to life.
          </h2>
          <div className="flex justify-center lg:justify-start">
            <button className="w-[330px] h-[50px] bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-400 transition-all">
              Start your Journey
            </button>
          </div>
        </div>

        <div className="w-full lg:w-1/2 hidden lg:flex justify-center">
          <img src={hro} className='w-[380px] h-[250px] rounded-lg' alt="Hero" />
        </div>
      </div>

      <div className='flex flex-col justify-evenly bg-pink-100 py-10 mt-10 p-8 '>
        <h1 className='text-center font-bold text-[32px] mb-4 sm:text-yellow-700'>
          Website & Digital marketing expert in Pakistan
        </h1>
        <p className='text-[16px] text-center text-gray-700 max-w-3xl mx-auto mb-6'>
          CodeNexus Digital is a team of website and digital marketing experts from Pakistan, helping businesses grow through custom website development, eCommerce solutions, SEO, social media marketing, and branding. We work with startups and established brands in Pakistan, international markets, and beyond to build fast, secure, and conversion-focused digital experiences. With a focus on creativity, performance, and long-term success, we deliver tailored strategies that turn ideas into results.
        </p>
        <div className="flex justify-center">
          <button className="w-[330px] h-[50px] bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-400 transition-all">
            Learn more about us
          </button>
        </div>
      </div>

      <div className='flex justify-evenly mt-6 p-4 flex-wrap '>
        <img src={tw} alt="Twitter" className='w-60 h-60 m-2' />
        <img src={tw} alt="Twitter" className='w-60 h-60 m-2' />
        <img src={tw} alt="Twitter" className='w-60 h-60 m-2' />
        <img src={tw} alt="Twitter" className='w-60 h-60 m-2' />
      </div>

      <h2 className='text-[42px] text-center mt-16 sm:mt-24 md:mt-32'>
        Our services to help your business grow
      </h2>


<div>

</div>
<div className='flex justify-evenly flex-wrap mt-8' >
               <Card heading="Mobile App"/>
                              <Card heading="GFX VFX"/>
               <Card heading="WEB App"/>
               <Card heading="Digital marketing"/>
</div>
<h2 className='text-[42px] text-center mt-16 sm:mt-24 md:mt-32 text-yellow-500 font-bold'>
        Our Core service
      </h2>
<h2 className='text-[20px] text-gray-800 mt-20 text-center'>At CodeNexus Digital, we build powerful websites, scalable eCommerce stores, and smart digital marketing strategies for small businesses in Pakistan. Whether you’re a clothing brand, restaurant, or startup, we help you grow online with custom websites, social media marketing, and branding. all designed to boost visibility, attract more customers, and drive real results.</h2>
   

   <div className='flex flex-wrap justify-around mt-12 sm:pl-18'>
   <Cardd title="Website Design & Development " detail="Modern, responsive websites built for speed and conversion perfect for growing your digital presence."/>
   
      <Cardd title="Ecommerec & Development " detail="Custom online stores using Shopify or WordPress secure, scalable, and built to sell fast."/>

         <Cardd title="Custom Web Application " detail="Custom online stores using Shopify or WordPress secure, scalable, and built to sell fast."/>

         <Cardd title="UI UX Design Service " detail="Custom online stores using Shopify or WordPress secure, scalable, and built to sell fast."/>

         <Cardd title="Graphic Design & Branding" detail="Custom online stores using Shopify or WordPress secure, scalable, and built to sell fast."/>
      <Cardd title="Search Engine OPtimization " detail="Custom online stores using Shopify or WordPress secure, scalable, and built to sell fast."/>
      <Cardd title="Social Media Marketing" detail="Custom online stores using Shopify or WordPress secure, scalable, and built to sell fast."/>
      <Cardd title="PPC Goggle Ads Managemnet" detail="Custom online stores using Shopify or WordPress secure, scalable, and built to sell fast."/>
   </div>

   <h2 className='mt-12 text-[45px] font-bold text-center text-yellow-700'>Industries We Surve</h2>

   <div className='bg-pink-200 rounded-xl p-8'><p className='text-[17px] text-center'>At <strong>CODENEX</strong> we empower businesses across Pakistan and globally to thrive online with custom website development and goal-focused digital marketing strategies. From ecommerce and service-based businesses to startups and corporations, we craft powerful, conversion-driven websites and marketing campaigns that drive real growth, visibility, and results.</p>
    </div>


<div className='flex flex-wrap justify-between mt-16 gap-[5px]'>
    
    <Carddd name="Ecommerce & Retail" abt="Shopify, WooCommerce, Daraz, Amazon, and custom eCommerce store solutions."/>
    <Carddd name="Health Care & Clinic" abt="Shopify, WooCommerce, Daraz, Amazon, and custom eCommerce store solutions."/>
    <Carddd name="B2B & Corporate" abt="Shopify, WooCommerce, Daraz, Amazon, and custom eCommerce store solutions."/>
    <Carddd name="Education & Coaching" abt="Shopify, WooCommerce, Daraz, Amazon, and custom eCommerce store solutions."/>
    <Carddd name="Real Estate & Const" abt="Shopify, WooCommerce, Daraz, Amazon, and custom eCommerce store solutions."/>
    <Carddd name="Food & Rest " abt="Shopify, WooCommerce, Daraz, Amazon, and custom eCommerce store solutions."/>
    <Carddd name="Auto & Deal" abt="Shopify, WooCommerce, Daraz, Amazon, and custom eCommerce store solutions."/>
    <Carddd name="Freelance & startup " abt="Shopify, WooCommerce, Daraz, Amazon, and custom eCommerce store solutions."/> 
    </div>


    <div className='h-[380px] rounded-2xl shadow-2xl mt-12 bg-pink-200  flex justify-center items-center p-auto '>
<div className='w-[400px] p-4 lg:w-[700px] h-[280px] rounded-3xl shadow-3xl bg-white  flex flex-col justify-between '>
     <h4 className='text-[24px] text-center font-bold'>Looking to boost your online visibility and drive real business growth?</h4>
<p className='text-[20px] text-center'>Try our services risk-free with a 30-day money-back guarantee — your satisfaction is our priority from day one.
</p>
<button className='mt-4 w-[100px] h-[52px] rounded-3xl bg-yellow-500 text-[20px] cursor-pointer hover:bg-yellow-200 m-auto transition ease-in duration-300'>Quote</button>
</div>
    </div>


    </div>
  );
};

export default Home;
