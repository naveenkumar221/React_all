import React from "react"

export class Conditional3 extends React.Component{
    constructor(){
        super();
        this.state ={
            hadlunch : true
        }
    }

    render(){
        return(
            <>
            {
                this.state.hadlunch && <h1>Healthy</h1>
            }
            </>
        )
       
    }
}