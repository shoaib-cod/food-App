import React from 'react'
import { assets } from '../assets/assets.js'
function Navbar() {
    const [menu, setmenu] = React.useState("menu")
    return (

        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
                <div className="">
                    <img src={assets.logo} alt="Logo" className="h-10 w-auto" />
                </div>
                <ul className="hidden md:flex space-x-8 text-gray-700 font-semibold">
                    <li onClick={() => { setmenu("home") }} className={`${menu === "home" ? "underline" : ""} hover:text-orange-500 cursor-pointer`}>Home</li>
                    <li onClick={() => { setmenu("menu") }} className={`${menu === "menu" ? "underline" : ""} hover:text-orange-500 cursor-pointer`}>Menu</li>
                    <li onClick={() => { setmenu("mobile") }} className={`${menu === "mobile" ? "underline" : ""} hover:text-orange-500 cursor-pointer`}>Mobile App</li>
                    <li onClick={() => { setmenu("contact") }} className={`${menu === "contact" ? "underline" : ""} hover:text-orange-500 cursor-pointer`}>Contact Us</li>
                </ul>
                <div className="flex items-center space-x-4">
                    <img src={assets.search_icon} alt="Search" className="h-6 w-6 cursor-pointer" />
                    <div className="relative">
                        <img src={assets.basket_icon} alt="Basket" className="h-6 w-6 cursor-pointer" />
                        {/* You can add a badge for cart items here */}
                    </div>
                    <button className="ml-2 px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition">Sign In</button>
                </div>
                {/* Mobile menu button */}
                <div className="md:hidden flex items-center">
                    <button className="text-gray-700 focus:outline-none">
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
            {/* Mobile menu (hidden by default, you can add state to toggle) */}
            <div className="md:hidden px-4 pb-4">
                <ul className="space-y-2 text-gray-700 font-semibold">
                    <li className="hover:text-orange-500 cursor-pointer">Home</li>
                    <li className="hover:text-orange-500 cursor-pointer">Menu</li>
                    <li className="hover:text-orange-500 cursor-pointer">Mobile App</li>
                    <li className="hover:text-orange-500 cursor-pointer">Contact Us</li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
