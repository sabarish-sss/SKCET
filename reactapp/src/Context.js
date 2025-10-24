// import React, { useContext, useState } from 'react'
// import { apple, Sav } from './context/Globalcontext';

// // function Context() {
// //     // let a = [1,2,3,4,5,6];
  
// //     // // const[abc,setStateabc] = useState[{}];
// //     //  let b = [...a];
// //     //  console.log(b)

// //     let user = {
// //         name : "dss",
// //         age : 45,
// //         email : "gefqg"
// //     }
// //     let name = {...user, name:"ssss",age: 90}
    
// //     console.log(name)
// //   return (
// //     <div>
      
// //     </div>
// //   )
// // }

// // export default Context
// // import React from 'react'

// function Context({}) {
//   const abc = useContext(apple);
//   return (
//     <div>
//       <h1>Context {abc.name} </h1>
      
//     </div>
//   )
// }

// export default Context

import { useContext } from "react";
import { sirtold,  } from "./App";
import React from "react";
function context( ){ 
const saba = useContext(sirtold);

const textstyle = {
    backgroundcolor: Theme ==="light"?"white":"black"
    // color : theme === "light"?"black":"white"
};
  return(
    <div>
    <h1 style={textstyle}>heloo</h1>
    </div>
)
}

export default context
 