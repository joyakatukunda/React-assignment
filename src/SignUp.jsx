
import {useState} from "react"

function SignUp (){
 
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });



function handleChange(event, field){
  let currentValue = event.target.value
  setFormData({
   ...formData,
   [field]: currentValue
  
  
  })
  }

  function handleSubmit(event){
    event.preventDefault();
   
    if(formData.password !== formData.confirmpassword){
      alert("Password not the same ")
      } else {
          //push to DB
      console.log(formData)
     
  
      }
     


  }
    
   
   

   


  
    
   
  








return (

    
 <div className="signupform">

   <h1>Sign Up</h1>
      
    <form >
       
     <div>
       <label htmlFor="firstname">First Name</label>
       <input type="text" id="firstname" required value={formData.firstname} onChange={ function(event){
       handleChange(event, "firstname")
      }} />
     </div>

     <div>
       <label htmlFor="lastname">Last Name</label>
       <input type="text" id="lastname" required value={formData.lastName} onChange={ function(event){
       handleChange(event, "lastName")
      }} />
     </div>

     <div>
       <label htmlFor="phonenumber">Phone Number</label>
       <input type="text" id="phonenumber" required value={formData.phone} onChange={ function(event){
       handleChange(event, "phone")
      }} />
     </div>

     <div>
       <label htmlFor="email">Email</label>
       <input type="email" id="email" required value={formData.email} onChange={ function(event){
       handleChange(event, "email")
      }} />
     </div>

     <div>
       <label htmlFor="password">Password</label>
       <input type="password" id="password"  required value={formData.password} onChange={ function(event){
       handleChange(event, "password")
      }} />
     </div>

     <div>
       <label htmlFor="cpassword">Confirm Password</label>
       <input type="password" id="cpassword" required value={formData.confirmPassword} onChange={ function(event){
       handleChange(event, "confirmPassword")
      }} />
     </div>
      
     <div>
       <button type="submit">Create Account</button>
     </div>




    </form>





   
 </div>


)
}

export default SignUp;