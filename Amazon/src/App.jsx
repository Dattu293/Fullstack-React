import { useState } from 'react'
import HEADER from './components/header.jsx'
import SECTION from './components/section.jsx'
import FOOTER from './components/footer.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <HEADER />
      <SECTION />
      <FOOTER />
    </div>
    
  )
}

export default App;
// import { useState ,useEffect} from "react";
// import {Helmet,HelmetProvider} from "react-helmet-async";
// import "./App.css";
// function App(){
//   const [visit,setVisit]=useState(0);
//     useEffect(() =>{
//         console.log("Profile Visited")
//       },[visit])
//   return(
//     <HelmetProvider>
//     <div>
//       <Helmet>
//         <title>{`VisitCount: ${visit}`}</title>
//       </Helmet>
//        <h1>Visit Count:{visit}</h1>
//       <button onClick={()=>setVisit(visit+1)}>Visit Profile</button>
//       {
//         visit>=5 &&
//           <h1>✨Popular Profile</h1>
//       }
//       </div>
//       </HelmetProvider>
    
//   )
// }
// export default App;