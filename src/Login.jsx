
import {useState} from "react"




function handleSubmit (event){
    event.preventDefault();

}



function Login (){

    
return(
   
    <div className="logincontainer">

        <h1>Login</h1>
       <form>
       
       <div>
        <label htmlFor="">Email</label>
        <input type="email" />
       </div>
    
       <div>
        <label htmlFor="">Password</label>
        <input type="password"/>
       </div>

       <div>
        <button type="submit">Login</button>
       </div>


       </form>

      </div>


 )


}

export default Login ;
