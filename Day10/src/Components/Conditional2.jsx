import React from "react"

export class Conditional2 extends React.Component{
    constructor(){
        super();
        this.state = {
            isMornging : false
        }

    }
    render(){
        return(
            <>
            {
                this.state.isMornging ? <h1>Good morning </h1> : <h1>Good Evening </h1>
            }
            </>
        )
    }
}