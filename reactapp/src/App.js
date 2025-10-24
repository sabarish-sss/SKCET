// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React, { createContext, useContext } from 'react'
import Context from './Context';
import { useState } from 'react';
import Provider from './context/Globalcontext';


export const Sirtold = createContext();
 

function App() {
  const [Theme, setTheme] = useState("light");

  };
     return (
    <Sirtold.Provider value={Theme}>
      <button onClick={()=>{
        setTheme: theme==="light"?"dark":"white"
      }}>click</button>
      <Context/>
    </Sirtold.Provider>
  )


export default App
 