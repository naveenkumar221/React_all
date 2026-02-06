import React from "react";

export class Conditional extends React.Component{
    constructor(){
        super();
        this.state ={
            isloggecin : false
        }

    }

    render(){
        if(this.state.isloggecin){
            return <h1>Logged in Sucessfully </h1>
        }
        else{
            return <h1>Please Login </h1>
        }
       
        
    }

}