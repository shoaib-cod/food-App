import React from 'react'
import { assets } from '../assets/assets'

function Fooditem(items) {
  console.log(items);
  
  return (
    <div key={items._} className=' h-55 w-55 bg-amber-400' >
      <div >
        <img src={assets.add_icon_green} alt="" />

      </div>
      <div>
        <div>
            {}
            <img src={items.imges} alt="" />
        </div>
        <p>{}</p>
        <p>{}</p>
      </div>
    </div>
  )
}

export default Fooditem
