import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LuMapPin } from "react-icons/lu";
import { FaCaretDown } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import { RxCross1 } from "react-icons/rx";
import { useCart } from "../context/CartContext";
import { HiMenuAlt1, HiMenuAlt3 } from "react-icons/hi";
import ResponsiveMenu from "./ResponsiveMenu";

function Navbar({ location, getLocation,openDropdown,setOpenDropdown }) {
  const {cartItem} = useCart()
  const [openNav, setOpenNav] = useState(false)
  const toggleDropdown = () => {
    setOpenDropdown(!openDropdown)
  }

  // const location = false;
  return (
    <div className="bg-white py-3 shadow-2xl md:px-0 px-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* logo section */}
        <div className="flex gap-7  items-center">
          <Link to={"/"}>
            <h1 className="font-bold text-3xl">
              <span className="text-red-500 font-serif">Z</span>aptro
            </h1>
          </Link>
          <div className="md:flex hidden gap-1 cursor-pointer text-gray-700 items-center">
            <LuMapPin className="text-red-500" />
            <span>{location ? <div className="-space-y-2">
              <p>{location?.suburb}</p>
              <p>{location?.city}</p>
            </div> : "Add Address"}</span>
            <FaCaretDown onClick={toggleDropdown} />
          </div>
          {openDropdown ? <div className="w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md">
            <h1 className="font-semibold mb-4 text-xl flex justify-between">Change Location <span onClick={toggleDropdown}><RxCross1 /></span></h1>
            <button className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400 transition-all" onClick={getLocation}>Detect my location</button>
          </div> : null}
        </div>
        <nav className="flex gap-5 items-center">
          <ul className="md:flex gap-7 items-center font-semibold text-xl hidden">
            <NavLink to={"/"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}>
              <li>Home</li>
            </NavLink>
            <NavLink to={"/products"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}>
              {" "}
              <li>Product</li>
            </NavLink>
            <NavLink to={"/about"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}>
              <li>About</li>
            </NavLink>
            <NavLink to={"/contact"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}>
              <li>Contact</li>
            </NavLink>
          </ul>
          <Link to={'/cart'} className="relative">
            <FaCartShopping className="h-6 w-6" />
            <span className="bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full absolute -top-2.5 -right-2.5 text-white">
              {cartItem.length}
            </span>
          </Link>
          <div className="hidden md:block">
            <SignedOut>
              <SignInButton className='bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer' />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>

            {openNav ? <HiMenuAlt3 onClick={()=>setOpenNav(false)} className="h-7 w-7 md:hidden"/> : <HiMenuAlt1 onClick={()=>setOpenNav(true)} className="h-7 w-7 md:hidden" />}
        </nav>

      </div>
      <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav}/>
    </div>
  );
}

export default Navbar;
