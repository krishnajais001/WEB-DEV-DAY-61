import React from "react"

export default function Card({name,age,greet}){
    return(
   <div>
     
        <div>
            <p>{name}</p>
            <p>{age}</p>
            <button onClick={greet}>Click</button>
        </div>
    </div>

    )
}