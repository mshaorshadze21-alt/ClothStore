
const CircleButton = ({icon}) => {
  return (
    <button className="w-12 h-12 p-2 rounded-full bg-black text-lg flex justify-center items-center">
        <span>{icon}</span>
    </button>
  )
}

export default CircleButton