import { useState } from "react"
import { useTodoContext } from "./Components/TodoContex"


function App() {
  const {addTodo,updateTodo,deletTodo,addmsg,updatemsg,deletmsg,todos}=useTodoContext()
  
  const [editid,setEditid]=useState('')
  const [updatedtext,setUpdatedtext]=useState('')
  const [todo,setTodo]=useState('')
  const handleOnSubmit=(e)=>{
    e.preventDefault();
    addTodo(todo)
    setTodo('')
  }

   const handleDelete=(id)=>{
      deletTodo(id)
   }

   const handleupdate=(id,updatedtext)=>{
      updateTodo(id,updatedtext)
      setEditid('')
   }

  return (
<div className="w-full min-h-screen flex flex-col items-center justify-center bg-gray-100">
  <div className="bg-white p-8 rounded-2xl shadow-md w-96 relative">
    <form className="flex flex-col gap-4" onSubmit={handleOnSubmit}>
      <h1 className="text-2xl font-semibold text-center text-gray-700">
        Manage Your Todo App
      </h1>

      <label className="text-gray-600 font-medium">Enter Todo:</label>

      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Add a task..."
      />

      <button
        type="submit"
        className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add Todo
      </button>
    </form>
  </div>

  {/* Todo List */}
  <div className="mt-8 w-96 bg-white p-4 rounded-xl shadow ">
    <ol className="list-decimal pl-5 space-y-2 ">
      {todos &&
        todos.map((todo) => (
          <li
            key={todo._id}
            className="text-gray-700 bg-gray-50 p-2 rounded-md shadow-sm  flex justify-between"
          >
            {editid === todo._id ?
            (
              <div>
                <input type="text"
                className="border rounded-lg"
                value={updatedtext}
                onChange={(e) => setUpdatedtext(e.target.value)}
                />
                <button className="relative left-10 cursor-pointer" onClick={() => handleupdate(todo._id,updatedtext)}>Save Change</button>
              </div>
            ):(
              <>
            {todo.todo} 
            <button className="cursor-pointer" onClick={() =>{
              setEditid(todo._id)
              setUpdatedtext(todo.todo)
            }}>edit</button>
            <button className="cursor-pointer" onClick={() => handleDelete(todo._id)}>Delete</button>
            </>
            )}
          </li>
        ))}
    </ol>
  </div>
</div>

  )
}

export default App