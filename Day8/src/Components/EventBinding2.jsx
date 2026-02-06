import React from "react";


export class EventBinding2 extends React.Component{
    constructor(){
        super();
        this.state= {
            name : "Durga",
            gf : "Anupama"
            
        }
    }

    newgf = ()=>{
        this.setState({
            name:"Uppal_balu"
        })
    }

    oldgf = ()=>{
        this.setState({
            name: "Durga"

        })
    }


    namegf = ()=>{
        this.setState({
            name :"Laxmi"
        })
    }


    render(){
        return(
            <>
            <h1>hari girlfriend name is {this.state.name}</h1>
            <button onClick={this.newgf}>New Girlfriend </button>
            <button onClick={this.oldgf}>Old Girlfriend</button>
            <p>Surya Girlfriend : {this.state.gf}</p>

            <button onClick={()=>{
                this.setState({
                    gf : "Anushkha"
                })
            }}>second Girlfriend</button>
            </>

        );
    }
}