import InputContainer from "./Components/InputContainer"
import TodoContainer from "./Components/TodoContainer"
import { useEffect, useState } from "react"
export default function App(){
  const [inputVal,setInputVal]=useState("")
  const [todo,setTodo]=useState(()=>{
    const saved=localStorage.getItem("todo")
    return saved?JSON.parse(saved):[]
  })

  useEffect(()=>{
    localStorage.setItem("todo",JSON.stringify(todo))
  },[todo])

  const addTodo=()=>{
    const trimmedInput=inputVal.trim()
    if (trimmedInput!==''){
      const newTodo ={
        id:todo.length+1,
        name:trimmedInput.trim(),
        checked:false
      }
      setTodo([...todo,newTodo])
      setInputVal('')
    }
  }

  const deleteTodo=(getCurrentId)=>{
    setTodo(todo.filter(t=>t.id!==getCurrentId))
    console.log(todo)
  }
  

  return(
    <div className="h-screen flex flex-auto flex-col justify-center items-center gap-5">
        <h1 className="text-2xl font-medium ">Todo List</h1>
        <InputContainer inputVal={inputVal} setInputVal={setInputVal} addTodo={addTodo}/>
        <div className=" flex flex-col items-center gap-6">
              {todo&&todo.length>0?
                todo.map((item,index)=>(
                  <TodoContainer index={index} item={item} deleteTodo={deleteTodo}/>
                ))
              :<h1 className="text-md font-regular ">No Todo available</h1>}
        </div>
    </div>
  )
}