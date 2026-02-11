// import { useState } from "react";

export function EventBinding(){
    // const [count, setCount]= useState(0)

    // const decrement = ()=>{
    //     setCount(count-1)
    // }

    const greet = (name)=>alert(`Hello, ${name}`)
    return(
        <>

       {/* <h1>
        The Count : {count}
       </h1>
        <button onClick={()=>{
            setCount (count+1)
        }}>
            clcik me 
        </button>


        
        <button onClick={decrement}> Decrement</button> */}
         <h1>The name is :</h1>
        <button onClick={()=>{
            greet("naveen")
        }}>
            Display</button>



        </>
    );
}