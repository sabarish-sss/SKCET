import { createContext } from "react"
import Context from "../Context"



    export const apple = createContext()

function Provider ({}){  
    let values = {
        name : "sss"
    } 
    return(<apple.Provider value={values}>
           <Context/>
           </apple.Provider>
    )
}

export default Provider

 