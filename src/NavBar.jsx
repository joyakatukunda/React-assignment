
import {Link} from "react-router-dom"

function NavBar (){

return (
 <header className="header1">
   
   <img src="" alt="logo" />

   <nav >
     <ul className="nav1">

        
        <li>
         <Link to= "/" >
         Login
         </Link>
          
        </li>


        <li>
         <Link to= "/SignUp" >
         Sign Up
          </Link>
        </li>



           <li>
             <Link to= "/Products" >
              Products
              </Link>
            </li>


     </ul>
   </nav>


 </header>


)
}

export default NavBar;

