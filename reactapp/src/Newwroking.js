    import React from 'react'

    function Newwroking() {
        let arr = [{
            name: "saba",
            number : 35,

        },
    {
        name: "saaa",
        number : 78,
    }]
    return (

        <div>
            {
            arr.map((item) =>
            // { 
                // return <div>
            <h1>{item.number}<  /h1>
            // </div>
            // }                                                                                              
    )}
        {/* <h1>{arr[1].name}</h1> */}
        </div>
    )
    }

    export default Newwroking
