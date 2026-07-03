

const SearchCategories = () => {
  return (
    <div className="flex flex-col gap-4">
        <span className="flex flex-col gap-2">
            <a>Men</a>
            <a>Women</a>
            <a>Kids</a>
        </span>
        <span className="bg-gray-100 w-fit py-2 px-2 gap-2 flex justify-between items-center">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" className=""/>
            <label htmlFor="">search</label>
        </span>
    </div>
  )
}

export default SearchCategories