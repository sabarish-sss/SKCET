import { useEffect,useState } from "react"
import React from "react"


function Sanu(props){
    useEffect(()=> {
        console.log("mount")

        return()=>{
            console.log("unmount.")
        }
    },[])
    return(
        <div>   
            <h1>hlo</h1>
        </div>
    )
}
export default Sanu  