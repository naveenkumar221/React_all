function Listrendering2(){
    const products = [{
        name:"Pants",
        price:"1500rs"
    },{
        name:"Shirt",
        price:"800rs"
    },{
        name:"watch",
        price:"8000rs"},
        {
            name:"shoe",
            price:"1500rs"
    }];
    return (
        <>
        {
            products.map((p)=>(
            <div>
             
            <h1 style={{backgroundColor:"red",display:'inline',margin:"10px"}}> {p.name}</h1>
            <h1 style={{backgroundColor:'green',display:"inline",margin:"10px"}}> {p.price}</h1>

            </div>
           


        ))

        }

       


        </>

    );
}

export default Listrendering2