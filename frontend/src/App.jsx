import './App.css'
import './index.css'
import Home from './components/Home'
import {BrowserRouter as Router,Route,Routes,Link} from 'react-router-dom'

function App() {

  return (
    <Home />
    // <>
    // <Router>
    //   <Routes>
    //   <Route path="/" element={<Home />} />
    //   </Routes>
    // </Router>
    // </>
  )
}

export default App
