import Button from "./Button"
import ArrowButton from "./ArrowButton"


const Main = () => {
  return (
    <main className="w-full h-80 grid grid-cols-3 gap-20">
        <div className="flex flex-col justify-between">
            <div>
                <h1 className="text-6xl font-medium">NEW COLLECTION</h1>
                <p>Summer</p>
                <span>2024</span>
            </div>
            <div className="flex items-center justify-between">
                <Button/>
                <span className="flex gap-2">
                    <ArrowButton icon = {<i class="fa-solid fa-angle-left"></i>}/>
                    <ArrowButton icon = {<i class="fa-solid fa-angle-right"></i>}/>
                </span>
            </div>


        </div>
        <div className="bg-red-400">

        </div>
        <div className="bg-red-400">

        </div>

    </main>
  )
}

export default Main