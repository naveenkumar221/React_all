import React from "react";

export  class Props extends React.Component{

    render(){
        return(
            <div>
                              
                <div>
                   {/* <h1> hello </h1> */}
                    <h1>Emp Details</h1>
                    <p>EMP ID : {this.props.eid}</p>
                    <p>EName :{this.props.ename} </p>
                    <p>Emp sal : {this.props.esal} </p>
                    <p>Edept : {this.props.edept} </p>
                    <p>Emp email : {this.props.ememail} </p>
                    <p>Eate :{this.props.eate ? "Employee Eaten the Food" : "Employee eating manager brain"} </p>
                    <p>Emp skills : {this.props.skills} </p>

                </div>

                
            </div>
        )
    }

}