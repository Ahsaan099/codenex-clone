import React from "react";
import tw from './assets/tw.png';

function About() {
  return (
    <div className="w-full font-sans text-gray-800">
      <section className="w-[80%] m-auto mt-8 bg-[#fff8e9] py-10 px-4 flex flex-col lg:flex-row items-center lg:justify-between gap-10">
        <div className="max-w-xl space-y-4 text-center lg:text-left pl-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Website & Digital Marketing Experts From Pakistan
          </h1>
          <p className="text-gray-700">
            We specialize in crafting high-converting websites and strategic digital campaigns designed to boost your online presence and grow your business.
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold transition-all">
            Get Started
          </button>
        </div>

        <div className="flex justify-center w-full lg:w-1/2">
          <img
            src={tw}
            alt="Hero"
            className="w-full max-w-md"
          />
        </div>
      </section>

      <section className="py-14 bg-white px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          About <span className="text-yellow-500">CodoNexus Digital</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mt-3">
          CodoNexus Digital provides innovative website development and digital marketing solutions that boost online visibility and help businesses expand.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 max-w-5xl mx-auto">

          <div className="p-6 shadow-lg rounded-xl bg-[#fff8e9]">
            <h3 className="text-xl font-semibold mb-2">Who We Are</h3>
            <p className="text-gray-700">We are a creative digital agency offering expert website development and digital marketing solutions for businesses.</p>
          </div>

          <div className="p-6 shadow-lg rounded-xl bg-[#fff8e9]">
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-700">To deliver high-quality digital solutions that drive measurable growth and long-term success for our clients.</p>
          </div>

          <div className="p-6 shadow-lg rounded-xl bg-[#fff8e9]">
            <h3 className="text-xl font-semibold mb-2">Our Approach</h3>
            <p className="text-gray-700">We combine creativity, strategy, and data-driven techniques to maximize results and enhance your online presence.</p>
          </div>

          <div className="p-6 shadow-lg rounded-xl bg-[#fff8e9]">
            <h3 className="text-xl font-semibold mb-2">Who We Serve</h3>
            <p className="text-gray-700">We work with startups, small businesses, and established brands to help them grow digitally and reach more customers.</p>
          </div>

        </div>
      </section>

      <section className="py-14 bg-gray-100 px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Why Choose CodoNexus Digital?</h2>
        <p className="text-gray-700 max-w-3xl mx-auto mt-3">
          We provide modern, responsive websites and powerful marketing strategies designed to help your business stand out and attract more customers.
        </p>
      </section>

      <section className="py-10 bg-white px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Our Core Vision</h2>
        <p className="text-gray-700 max-w-2xl mx-auto mt-3">
          To empower businesses by delivering reliable digital solutions that enhance visibility, engagement, and long-term growth.
        </p>
      </section>

      <section className="py-14 bg-[#fff8e9] px-4 text-center">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 max-w-3xl mx-auto">
          Looking to boost your online visibility and drive real business growth?
        </h2>
        <button className="mt-6 bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-lg font-semibold transition-all">
          Contact Us
        </button>
      </section>
    </div>
  );
}
export default About;