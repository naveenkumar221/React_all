// import { CounterApp } from "./Components/CounterApp"

import { ChildernProps } from "./Props/ChildrenProps"
import { Props1 } from "./Props/Props1"
// import { Props } from "./Props/Props"




// import CounterApp from "./Components/CounterApp"



function App() {


  const student = ["53", "Naveen", "kadapa", "maggie" ]
  

  return (
    <>
    {/* /* <CounterApp /> */ }

    {/* <Props eid="1201" ename="sai" esal={25000} edept="react dev" ememail="sai@gmail.com" eate = {true} skills={["HTML, CSS, JSON, JS"]}  />
    <Props eid="1202" ename="kumar" esal={30000} edept="full stack" ememail="kumar@gmail.com" eate ={false} />
    <Props eid="1203" ename="sai34" esal={40000} edept="Data analysist" ememail="sai3456@gmail.com" eate ={false} skills={["PowerBI, Python"]}/> */}
   {/* <ChildernProps name="sai" age={99} place="hyd" salary="25000" skills={["HTML", "CSS", "ReactJS", "PDBC", "JS", "Django"]}> </ChildernProps> */}
   {/* <ChildernProps name="hari" age={22} place="ppt" salary="30000"><div><h1>Childern</h1></div></ChildernProps> */}
    
  <Props1 student = {student} />
    </>
  )
}

export default App
