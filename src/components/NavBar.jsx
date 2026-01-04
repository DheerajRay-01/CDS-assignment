import logo from "../assets/logo.png";
import React from 'react'

const NavBar = () => {
  return (
  <nav className="flex w-full items-center justify-between px-10 py-6">
      
      {/* Logo */}
      <div className="w-20">
        <img src={logo} alt="CDS Logo" className="w-full object-contain" />
      </div>

      {/* Nav Items */}
      <ul className="hidden md:flex gap-9 text-sm text-gray-200">
        {["Services", "Industries", "Insights", "About Us", "Careers"].map(
          (item) => (
            <li
              key={item}
              className="cursor-pointer transition hover:text-white"
            >
              {item}
            </li>
          )
        )}
      </ul>

{/* contact us btn */}
<button className="relative rounded-full bg-[#303056] px-7 py-2 text-sm text-white shadow-[-2px_2px_5px_rgba(239,68,68,0.6)]  border-1-blue-600">
  Contact Us
</button>


    </nav>
  )
}

export default NavBar
