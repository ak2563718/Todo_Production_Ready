import axios from "axios";
import { createContext,useContext, useEffect, useState } from "react";

const TodoContex=createContext()

export const TodoProvider=({children})=>{
    const [addmsg,setAddmsg]=useState('')
    const [todos,setTodos]=useState([])
    const [updatemsg,setUpdatemsg]=useState('')
    const [deletmsg,setDeletmsg]=useState('')

    const addTodo=async(Data)=>{
       try {
        const res=await axios.post('http://localhost:2311/api/todo/addtodo',{todo:Data},{
            headers:{'Content-Type':'application/json'}
        })
        setTodos((prev)=>[...prev,{todo:Data}])
        setAddmsg(res.data.message)
       } catch (error) {
        setAddmsg(error.response.data.message)
       }
    }
    const getTodo=async()=>{
        try {
            const res=await axios.get('http://localhost:2311/api/todo/gettodo',{
                headers:{'Content-Type':"application/json"}
            })
            setTodos(res.data.allTodo)
        } catch (error) {
            console.error(error)
        }
    }

    const updateTodo=async(id,Data)=>{
        try {
            const res=await axios.patch(`http://localhost:2311/api/todo/updatetodo/${id}`,{
                todo:Data},{
                    headers:{"Content-Type":'application/json'}
                })
                setTodos((prev)=>prev.map((t)=>(t._id ===id ?{...t,todo:Data}:t)))
                setUpdatemsg(res.data.message)
        } catch (error) {
            console.error(error)
        }
    }

    const deletTodo=async(id)=>{
        try {
            const res=await axios.delete(`http://localhost:2311/api/todo/deletetodo/${id}`,{
                    headers:{'Content-Type':"application/json"}
            })
            setTodos(todos.filter((todo)=>todo._id !==id))
            setDeletmsg(res.data.message)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=>{
        getTodo()
    },[])
return(
    <TodoContex.Provider value={{addmsg,updatemsg,deletmsg,todos,addTodo,updateTodo,deletTodo}}>
        {children}
    </TodoContex.Provider>
)
}

export const useTodoContext=()=>useContext(TodoContex)