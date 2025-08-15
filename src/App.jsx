
import NavBar from "./NavBar"
import Footer from "./footer"
import Login from "./Login"
import SignUp from "./SignUp"
import Products from "./Products"
import {BrowserRouter,Routes, Route}  from "react-router-dom"

function App (){

  return (

    

  <div className="container" >

   
    
   <BrowserRouter>
    
    <NavBar />

    <div className="maincontent">

   
      <Routes>
       <Route path ="/"  element ={<Login />} />
       <Route path ="/SignUp"  element ={  <SignUp />} />
       <Route path ="/Products"  element ={ <Products />} />
      </Routes>


      <Footer />

    </div>

   </BrowserRouter>

   
   


  </div>

  
  )
}
export default App;

