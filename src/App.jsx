import { useEffect } from "react"
import Home from "./Home"
import Login from "./Login"
import { BrowserRouter as Router, Route,Routes} from "react-router"
import { users } from "./Users";
function App() {

  useEffect (()=>{
    users();
  },[])

  return (
   <>
    <Router>
    <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/home" element={<Home />} />
    </Routes>
    </Router>
   </>
  )
}

export default App
