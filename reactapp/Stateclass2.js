import React, { Component } from 'react'

class Stateclass2 extends Component  {
    constructor(props){
        super(props);
        this.state = {count:0};
        // console.log("component is created");

    }
    // componentDidMount(){
        // console.log("componentdidmount");
    // }

    componentwillUpdate(){
        console.log("updated");

    }
    componentWillUnmount(){
        console.log("unmounted");
    }
    render(){ 
  return (
    <div>
      <h1>heloo</h1>
      
    
    </div>
  )}}


export default Stateclass2
