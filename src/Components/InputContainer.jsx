export default function InputContainer({inputVal,setInputVal,addTodo}){

  const handleEnter=(e)=>{
    if(e.key==='Enter') addTodo()
  }

    return(
        <div className="input-container flex justify-center items-center gap-4  w-[300px] md:w-[400px] lg:w-[550px]  overflow-hidden">
          <input
          type="text"
          value={inputVal}
          onKeyPress={handleEnter}
          onChange={(e)=>setInputVal(e.target.value)}
          className="border border-gray-400 shadow-neutral-400 px-4 py-1 rounded-lg focus:outline-none hover:border-gray-500 w-full"
          />
          <button
          className="px-3 py-1 text-2xl bg-amber-300 text-white font-bold rounded-lg"
          onClick={addTodo}
          >
            +
          </button>
        </div>
    )
}