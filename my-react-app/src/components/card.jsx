function Card(prop){
    return(
        <div> 
           <h1>{prop.name}</h1>
           <p>{prop.id}</p>
           <p>{prop.phone}</p>
           <p>{prop.email}</p>
        </div>                
    )
}
export default Card;