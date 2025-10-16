export default function TodoContainer({item,index,deleteTodo}){
    return(
        <div className="w-[325px] md:w-[450px] lg:w-[650px] px-5 py-2 text-lg flex justify-between gap-10 items-center bg-amber-300" key={item.name} >
                      <input type="checkbox" className="w-4 h-4 accent-blue-500 text-white" />
                      <p className="text-white font-semibold truncate">{item.name}</p>
                      <button
                      className="bg-amber-500 py-2 px-4 rounded-lg text-lg text-white font-medium cursor-pointer"
                      onClick={()=>deleteTodo(item.id)}
                      >Delete</button>
        </div>
    )
}