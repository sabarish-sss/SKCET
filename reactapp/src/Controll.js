// import React, { useState } from 'react'

// function Controll() {
//     let[fullname,setfullname]= useState("")
//   return (
//     <div>
//         <form> 
//       <input placeholder='full name '  onChange={(event) =>{ 
//          setfullname(event.target.value)
//        } }/>
//        <button>submit</button>
//       </form>
//     </div>
//   )
// }

// export default Controll

import React, { useState } from 'react'

function Controll() {
    let[Formdata,setFormdata] = useState({
        name : "",
        email:"",
        age: 13,
    })
  return (
    <div>
        <form>
            <input type='text' placeholder='enter name' name='fullname' value={Formdata.name}
            onChange={(event) =>{
                setFormdata({
                    ...Formdata,name: event.target.value0
                })
            }}
            />
            <input type='email' placeholder='enter email' name='email' value={Formdata.email}
            onChange={(event) =>{
                setFormdata({
                    ...Formdata,email: event.target.value
                }) 
            }}
            />
            <input type='number ' placeholder='enter age' name='age' value={Formdata.age}
            onChange={(event) =>{
                setFormdata({
                    ...Formdata,age: event.target.value
                })
            }}
            />
            <button>
                submit
            </button>
        </form>
      
    </div>
  )
}

export default Controll


   