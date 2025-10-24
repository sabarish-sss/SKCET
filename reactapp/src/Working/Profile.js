import { Component } from "react";
class Profile extends Component{
    render(){
        return(
            <><h1> {this.props.name}</h1><h1> {this.props.username}</h1><h1> {this.props.email}</h1><h1>  {this.props.about}</h1></>

        )
    }
}

export default Profile
