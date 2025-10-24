import React, { useRef, useState } from 'react'

function Form3() {
    // e.preventDefault();
    let fullnameinputref = useRef();
    const [fullname,setfullname] = useState("");
    const[list,setlist] = useState([]);
    
  return (
    <div>
      <form onSubmit={(e)=> {
         e.preventDefault();
         let input = fullnameinputref.current.value;
         setlist([ ... list,input])   // this is used to write the input,lizt is used to call the existing data in it...if not so mean too we need to declare it in the same way....or else we will not be able to write 
         setfullname(input) 
        // console.log(fullnameinputref.current.value);
        // setfullname(fullnameinputref.current.value);
      }}>
        <label for = "1" >  
            Name
        </label>
    
        <input id="1"
         placeholder= "Enter name  "  
         ref = {fullnameinputref }
        
         />
            <h1>{fullname}</h1>
        <br></br><button>sumit</button>                 
      </form>
      <ol>
            {list.map((item) =>{
                return <li>{item}</li>
            })}
      </ol>

    </div>
  )
}

export default Form3
