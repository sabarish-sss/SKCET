import { Component, useState } from "react";
import Day1 from "./Day1";
import Add3 from "./Add3";

function Sabarish(){
    let [hello,sethello] = useState("us");
    // render(){
        return(
            <div>
                <p>
                    Hello,World  {hello};
                </p>
                {/* {Day1()} */}
                <button onClick={ () => {
                    sethello("india");
                }}>
                   click                    
                </button>
                <Day1 title={"log"} description={"sub"} />
                <Day1 title={"how"} description={"hi"} />
                 
            </div>
        )
    // }
}


export default Sabarish;

