import React from 'react'
import { food_list} from '../assets/assets.js'
import Fooditem from './Fooditem.jsx'

function FoodDisplay() {
    
    console.log(food_list);
    
  return (

    <div>
      
      <h2>Top dishes near you </h2>
      <div>
        {food_list.map((items,index)=>{
            <Fooditem key={index} items={items} />
})}
      </div>
    </div>
  )
}

export default FoodDisplay
