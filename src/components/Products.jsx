import NavBar from "./NavBar"

const Products = () => {
  return (
    <div className="p-12 flex flex-col gap-19">
        <NavBar/>
        <div className="flex gap-10">
            <div className="w-1/5 flex flex-col ">
                <p>Filters</p>
                <span>Size</span>
                <div className="flex gap-1">
                    <span className="w-10 h-10 border border-gray-400 p-1 rounded-sm flex justify-center items-center">XS</span>
                    <span className="w-10 h-10 border border-gray-400 p-1 rounded-sm flex justify-center items-center">S</span>
                    <span className="w-10 h-10 border border-gray-400 p-1 rounded-sm flex justify-center items-center">M</span>
                    <span className="w-10 h-10 border border-gray-400 p-1 rounded-sm flex justify-center items-center">L</span>
                    <span className="w-10 h-10 border border-gray-400 p-1 rounded-sm flex justify-center items-center">XL</span>
                    <span className="w-10 h-10 border border-gray-400 p-1 rounded-sm flex justify-center items-center">2XL</span>
                </div>
                <div className="border-t-gray-500 bordet-t">
                    <p>Availability</p>
                    <input type="checkbox" placeholder="Availability"/>
                    <input type="checkbox" placeholder="Out Of Stack"/>
                </div>
                <div>
                    <span className="flex justify-between py-3 border-t-gray-500 border-b-gray-500 border-t border-b">
                        <p>Category</p>
                        <span><i className="fa-solid fa-angle-right"></i></span>
                    </span>
                    <span className="flex justify-between py-3 border-b-gray-500 border-b">
                        <p>Colors</p>
                        <span><i className="fa-solid fa-angle-right"></i></span>
                    </span>
                    <span className="flex justify-between py-3 border-b-gray-500 border-b">
                        <p>Price Range</p>
                        <span><i className="fa-solid fa-angle-right"></i></span>
                    </span>
                    <span className="flex justify-between py-3 border-b-gray-500 border-b">
                        <p>Collections</p>
                        <span><i className="fa-solid fa-angle-right"></i></span>
                    </span>
                    <span className="flex justify-between py-3 border-b-gray-500 border-b">
                        <p>Tags</p>
                        <span><i className="fa-solid fa-angle-right"></i></span>
                    </span>
                    <span className="flex justify-between py-3 border-b-gray-500 border-b">
                        <p>Ratings</p>
                        <span><i className="fa-solid fa-angle-right"></i></span>
                    </span>
                </div>

            </div>
            <div className="w-4/5 h-fit grid grid-cols-3 gap-10">
                <div>
                    <div className="bg-red-400 w-full h-70"></div>
                    <span>Cotton T Shirt</span>
                    <span className="flex justify-between items-center">
                        <p>Basic Slim Fit T-Shirt</p>
                        <span>$ 199</span>
                    </span>

                </div>
                <div>
                    <div className="bg-red-400 w-full h-70"></div>
                    <span>Cotton T Shirt</span>
                    <span className="flex justify-between items-center">
                        <p>Basic Slim Fit T-Shirt</p>
                        <span>$ 199</span>
                    </span>

                </div>
                <div>
                    <div className="bg-red-400 w-full h-70"></div>
                    <span>Cotton T Shirt</span>
                    <span className="flex justify-between items-center">
                        <p>Basic Slim Fit T-Shirt</p>
                        <span>$ 199</span>
                    </span>

                </div>
                <div>
                    <div className="bg-red-400 w-full h-70"></div>
                    <span>Cotton T Shirt</span>
                    <span className="flex justify-between items-center">
                        <p>Basic Slim Fit T-Shirt</p>
                        <span>$ 199</span>
                    </span>

                </div>
                <div>
                    <div className="bg-red-400 w-full h-70"></div>
                    <span>Cotton T Shirt</span>
                    <span className="flex justify-between items-center">
                        <p>Basic Slim Fit T-Shirt</p>
                        <span>$ 199</span>
                    </span>

                </div>
                <div>
                    <div className="bg-red-400 w-full h-70"></div>
                    <span>Cotton T Shirt</span>
                    <span className="flex justify-between items-center">
                        <p>Basic Slim Fit T-Shirt</p>
                        <span>$ 199</span>
                    </span>

                </div>
            </div>
        </div>
    </div>
  )
}

export default Products