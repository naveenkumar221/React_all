import './Style.css'
export  function Conditionalstyling(){
    const isloggedin = true
    return(
    <div>
        {
            isloggedin ? <p className ={isloggedin ? "login" : "logout"}> Sucessfully Loggedin </p> : <p>Failded to loin</p>
        }

    </div>
    )

}