import { useState } from 'react'
import Dashbord from './component/Dashbord.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
     <Dashbord />
    </>
  )
}

export default App
