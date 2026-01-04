import React from 'react'

const BgGradient = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      
      {/* Left → Middle → Right Gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#8f3d40_0%,#3b2f6e_45%,#1c1b3e_85%)]" />

      {/* Optional dark curve */}
  <div className="absolute -left-10 -right-10 top-24 h-[140%] rounded-[100%] bg-black/40 shadow-[0_-10px_40px_rgba(239,68,68,0.6)]" />

    </div>
  )
}

export default BgGradient
