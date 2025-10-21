import React from "react";
import { useState } from "react";


export function Box () {
    const[data,setData]=useState(null)
    function getData(val){
        setData(val.target.value)
    }
    const boxStyles = {
        border: '1px solid #ccc',
        padding: '50px',
        margin: '120px',
        
    };

    return (
        <div>
            <h1>{data}</h1>
        <div style={boxStyles}>
        <input type="text" placeholder="Type a title" onChange={getData}/>
        <button  type="submit">Add Title</button>
        </div>
      </div>

    

    )
}