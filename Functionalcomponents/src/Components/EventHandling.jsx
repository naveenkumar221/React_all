import { useState } from "react";

export function EventHandling(){
    const [name,setname] = useState ("");
    const handlename = (event)=>{
        setname(event.target.value);
    }
    return(
        <>
        {/* <button onClick={()=>{
            alert("hello,evevry one")
        }}> Click Me to Change</button> */}

        <input type="name" placeholder="Enter your name" onChange={handlename}>
        
        </input>
        <h1>The data i am entering is : {name} </h1>
        </>
    );
}