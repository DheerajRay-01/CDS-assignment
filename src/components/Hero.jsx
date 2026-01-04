import React from 'react'

const Hero = () => {
  return (
<div className="relative z-10 flex flex-col items-center text-center px-4 mt-15">
      

      <span className="mb-6 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs tracking-widest text-gray-200 backdrop-blur">
        CONSECTETUR ADIPISCING ELIT
      </span>


      <h1 className="mb-8 text-4xl font-extrabold leading-tight text-white md:text-6xl">
        Lorem Ipsum Dolor <br />
        Sit Ame
      </h1>


      <button className="rounded-full bg-white px-8 py-3 text-sm font-medium text-black transition hover:bg-gray-200">
        Explore More
      </button>

    <span className="text-white/60 text-xl mt-15">✦</span>

    </div>
  )
}

export default Hero
