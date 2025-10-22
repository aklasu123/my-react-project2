import React from "react";
import { useState } from "react";
import { Title } from "./Title";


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
            <Title title={data}/>
        <div style={boxStyles}>
        <input type="text" placeholder="Type a title" onChange={getData}/>
        <button  type="submit">Add Title</button>
        </div>
      </div>

    

    )
}