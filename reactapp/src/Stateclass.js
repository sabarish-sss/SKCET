import React, { Component } from 'react'
import Stateclass2 from '../Stateclass2';

class Stateclass extends Component  {
    constructor(props){
        super(props);
        // this.state = {count:0};
        this.state= {showStateclass2 :true}
        console.log("component is created");

    }
    componentDidMount(){
        console.log("componentdidmount");
    }

    componentDidUpdate(){
        console.log("updated");

    }
    
componentWillUnmount(){
    console.log( "unmount");
}
    render(){ 
  return (
    <div>
      <h1> count {this.state.count}</h1>
      {/* <button 
        onClick={()=>{
            this.setState({count:this.state.count +1})
        }}> up </button> */}
        <button on onClick={() =>{
            if(this.setState.showStateclass2==true){
                this.setState({showStateclass2 : false })
            }
            else{
                this.setState({showStateclass2 : true})
            }
        }}>
            click me
        </button>
    </div>
  )
}}

export default Stateclass                


