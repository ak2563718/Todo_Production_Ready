import { Todo } from "../models/todo.models.js";

export const addTodo=async(req,res)=>{
   try {
     const {todo}=req.body;
    if(!todo){
       return res.status(400).json({message:"You have to provide a Todo"})
    }
    const Todos=await Todo.create({
        todo:todo,
    })
    res.status(201).json({message:"Todo created Successfully",Todos})
   } catch (error) {
       res.status(500).json({message:"Internal server Error.!",error})
       console.log(error)
   }
}


export const gettodo=async(req,res)=>{
    try {
       const allTodo=await Todo.find({}) 
       if(!allTodo){
        return res.status(400).json({message:'No Todo found'})
       }
       res.status(200).json({allTodo})
    } catch (error) {
       res.status(500).json({message:"Internal server Error.!",error}) 
       console.log(error)
    }
}


export const updatetodo=async(req,res)=>{
    try {
       const id=req.params.id;
       const {todo}=req.body;
       if(!todo){
        return res.status(400).json({message:"Please provide a todo to update"})
       }
       const found=await Todo.findByIdAndUpdate(id,{todo:todo},{new:true})
       if(!found){
        return res.status(400).json({message:'No Todo found'})
       }
       res.status(200).json({message:"Todo updated successfully",found})
    } catch (error) {
       res.status(500).json({message:"Internal server Error.!",error}) 
       console.log(error)
    }
}

export const deletetodo=async(req,res)=>{
    try {
       const id=req.params.id;
       const delettodo=await Todo.findByIdAndDelete(id)
       if(!delettodo){
        return res.status(400).json({message:'Todo not found'})
       } 
       res.status(200).json({message:"Todo Deleted successfully",delettodo}) 
    } catch (error) {
        res.status(500).json({message:"Internal server Error.!",error}) 
       console.log(error) 
    }
}