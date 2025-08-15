

function Card (props){
 
    return (
   
        <div className="card">
     
            <div>
             <img className="cardimg" src= {props.image} alt="joy" />
            </div>
           
          <h3>{props.title} </h3>
          <p> {props.description} </p>
          <p> {props.price} </p>

        </div>

               

    )


}

export default Card; 