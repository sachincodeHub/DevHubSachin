 
export default function App() {
  return (
    <>
      <div className="container">
        <img src="https://media.istockphoto.com/id/2255239514/photo/genomic-researcher-in-her-30s-works-intently-at-a-computer-in-a-bright-modern-office-with.jpg?s=612x612&w=0&k=20&c=md2t-FLIfHL3y9HlZC_o2AEtiAattfG9p-OdU3PKkpM=" alt="img soft" />
        <h1>Sachin Kumar</h1>
        <p>I am a React ,Developer</p>
         <div className="btn">
        <button className='btn1'>Follow</button>
        <button className='btn2'>Message</button>
      </div>
      </div>
      {/* render com[onnets] */}
      <Profile
        name="Sachin"
        role="React Developer"
        age={22}
      />
    </>
   
  )
}


function Profile(props) {
  return (
    <>
      <div>
      <h1>{props.name}</h1>
      <p>{props.role}</p>
      <h3>{props.age}</h3>
    </div>
    </>
  )
}



