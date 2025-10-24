import React, { useState } from 'react';

function Boolusestate() {
  const [color, setcolor] = useState(true);

  return (
    <>
      <div
        style={
          color
            ? { backgroundColor: "black", color: "white", }
            : { backgroundColor: "white", color: "black", minHeight: "100vh" }
        }
        
      >
        {/* Conditional render */}
        {/* {color ? <h1>Saba</h1> : null} */}

        <button
          onClick={() => setcolor(!color)}
          style={{ margin: "3px", padding: "10px 10px" }}
        >
          Click
        </button>

        <img src="jaddu.avif"  />
      </div>
    </>
  );
}

export default Boolusestate;
