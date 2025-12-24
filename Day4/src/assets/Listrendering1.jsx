function Listrendering1 (){

    const movie = ["Og","salar","Darling","BB1","BB2"]
    return (
        <>
        <ul type="none">{
            movie.map((name,index)=>(
                <li key={index}>`The movi {index}, The movie name is {name}`</li>

            ))
            
            
            }</ul>



        </>

    );
}

export default Listrendering1