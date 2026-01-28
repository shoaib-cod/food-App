import React from 'react'
import Menuitems from '../../components/Menuitems'



function Home() {
  return (
    <div >
       <div className=" bg-[url(./header_img.png)] h-[34vw] my-8 relative max-w-6xl mx-auto bg-cover bg-center flex items-center justify-center rounded-xl shadow-lg">
            <div className="bg-white/30 p-8 rounded-lg text-center max-w-xl mx-auto">
                <h2 className="text-4xl font-bold mb-4 text-gray-800">Order your favour</h2>
                <p className="text-lg  mb-6">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse necessitatibus quidem voluptates. Non assumenda adipisci eum
                </p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded transition duration-200">
                    View Menu
                </button>
            </div>
        </div>
        <Menuitems/> 
         
    </div>
  )
}

export default Home
