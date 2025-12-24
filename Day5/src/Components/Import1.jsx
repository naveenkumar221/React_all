export default function Import1() {
  return (
    <>
      <h1 style={{backgroundColor:"yellow",textAlign:"center",color:"purple",margin:"20px"}}>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit.
        Fuga veniam eum quas sed nihil, rerum, magni, architecto
        quaerat aliquam fugiat sint impedit. In, quo ducimus
        voluptates beatae sequi tenetur possimus.
    
      </h1>
    </>
  );
}


export  function Content1(){
    return(
        <>
        {/*scrollamount = "50",direction="right",behaviour="alternate"  */}
        <h2 style={{backgroundColor:"red",textAlign:"center",margin:"20px"}}> Good welcome</h2>
        </>
    );
}


export function Footer(){
    return(
        <>
        <h1 style={{backgroundColor:"blue",textAlign:"center",margin:"20px"}}> Kasi raju kumar  </h1>
        </>

    );
}

export const Box = ()=>{
  return(
    <marquee style={{backgroundColor:"aqua",textAlign:"center",margin:"20px",fontSize:"50px"}}> Products are avaliable in the Box </marquee>
  );
}