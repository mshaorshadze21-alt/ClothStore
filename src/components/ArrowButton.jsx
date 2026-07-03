
const ArrowButton = ({icon}) => {
  return (
    <button className="w-fit h-fit p-2 bg-white/0 border-2 border-gray-200 text-gray-300 hover:border-gray-400 hover:text-gray-600">
        <span>{icon}</span>
    </button>
  )
}

export default ArrowButton