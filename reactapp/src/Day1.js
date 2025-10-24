import React from 'react'

function Day1(props) {//props are alwasys objects
    console.log(props);
  return (
        

    <button>
    {props.title}
   </button>
  )
}

export default Day1

