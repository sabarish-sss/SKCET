import React, { useState } from 'react'

function State() {
    let [count,setcount] = useState(0);
  return (
    <div>
        <h1>hi {count} </h1>
      <button onClick={() => {
        setcount(count = count + 1 );
    
      }}>do smtg</button>
    </div>
  )
}

export default State
