import React from "react";
export class Statemanegment extends React.Component{
    constructor(){
        super();
        this.state = {
            greeting :"Good morning"
        }
    }

    handlevent(){
        this.setState({
            greeting:"Good afternoon"
        })
    }
    render(){
        return(
            <>

            <h1>{this.state.greeting}</h1>
            <button onClick={()=>{
                this.handlevent()
            }}>Click me</button>


            </>
        );
    }

}