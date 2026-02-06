import React from "react";

export class ChildernProps extends React.Component{
    render(){
       return(
        <>
        <div style={{textAlign:"center", margin:"5%", width:"300px", height:"300px", border:"2px solid black",background:"yellow" ,color:"red"}}>
        <h2>{this.props.name}</h2>
        <h2>{this.props.age}</h2>
        <h2>{this.props.place}</h2>
        <h2>{this.props.salary}</h2>
        {/* <h2>{this.props.skills}</h2> */}


        
       <ul>
        {
            
            this.props.skills.map((item, index) => (
                //  <p key={index}>{item}</p> 
                <li key={index}>{item} </li>

            
            ))
        }

        </ul>

       


        <h3 style={{ color: "black", textAlign:"center", margin:"50%" }}>{this.props.children}</h3>

        </div>

        </>
       )
    }

}