import React from 'react';

const Card = (props) => {
  return (
    <div
      className='w-[300px] h-[350px] pl-6 pt-24 rounded sm:mb-8 shadow-xl text-yellow-500 mb-4 p-8'
    
    >
      <h3 className='font-bold text-[24px] mb-4'>{props.heading}</h3>
      <p className='text-[15px] text-gray-700'>
        We build fast, secure, and mobile-friendly websites that fit your business needs. Our custom websites are designed to reflect your brand and help you achieve your goals by creating a strong online presence.
      </p>
    </div>
  );
};

export default Card;
