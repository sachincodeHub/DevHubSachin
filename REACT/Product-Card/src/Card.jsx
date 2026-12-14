export default function Card(props) {
  return (
    <div className="card">
      <img src={props.img} alt="watch" />
      <div className="descrition">
              <h3>{ props.heading}</h3>
        <div className="btn">
          <button className='sky-blue'>$10</button>
          <button className='yellow'>5.0</button>
        </div>
              <p>{ props.description}</p>
      </div>
      <button className='Addtocart'>Add to cart</button>
   </div>
  )
}
