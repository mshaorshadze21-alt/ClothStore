import NavBar from "./components/NavBar"
import SearchCategories from "./components/SearchCategories"
import Main from "./components/Main"
import { Routes, Route } from "react-router-dom"
import Products from "./components/Products"

function App() {
  

  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/product" element={<Products/>}></Route>
    </Routes>
  )
}

export default App




const Home = () => {
  return (
    <div>
      <div className="p-12 flex flex-col gap-19">
      <NavBar/>
      <SearchCategories/>
      <Main/>
      </div>
    </div>
  )
}

