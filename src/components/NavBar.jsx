import { Link } from "react-router-dom"

const NavBar = () => {
  return (
    <nav className="w-full h-fit flex justify-between items-center text-xl">
      <div className="flex gap-8">
        <span className="text-2xl"><i className="fa-solid fa-bars"></i></span>
        <span className="flex gap-6 text-xl">
          <Link to="/">Home</Link>
          <a>Collections</a>
          <Link to="/product">Products</Link>
          <a>New</a>
        </span>
      </div>

      <div className="text-2xl">
        <i className="fa-solid fa-caret-left text-gray-300"></i>
        <i className="fa-solid fa-caret-right"></i>
      </div>

      <div className="flex gap-8 items-center">
        <span className="w-12 h-12 p-2 rounded-full bg-black text-lg flex justify-center items-center"><i className="fa-regular fa-heart text-white"></i></span>
        <span className="flex items-center">
          <span className="w-fit h-12 px-4 py-2 bg-black text-white rounded-3xl">cart</span>
          <span className="w-12 h-12 rounded-full border-5 border-black text-lg flex justify-center items-center"><i className="fa-solid fa-bag-shopping"></i></span>
        </span>
        <span className="w-12 h-12 p-2 rounded-full flex justify-center items-center text-white bg-black text-lg"><i className="fa-regular fa-user"></i></span>
      </div>
    </nav>
  )
}

export default NavBar