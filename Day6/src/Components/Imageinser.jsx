import Naveen from "../Image/Marvel.jpg";

export default function Imageinser() {
  return (
    <>
      <h1>Image adding from the public folder</h1>
      <img src="/Cartoon1.webp" alt="Cartoon" />

      <h1>Image adding from the src folder</h1>
      <img style={{width:"300px",textAlign:"center",alignContent:"center",alignItems:"center"}}src={Naveen} alt="Marvel" />
      <img src="../../public/Cartoon1.webp"></img>
    </>
  );
}