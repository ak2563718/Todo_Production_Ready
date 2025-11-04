import mongoose from "mongoose";

const todoSchema=new mongoose.Schema({
    todo:{
        type:String,
        unique:true,
        required:true,
    }
},{timestamps:true})

export const Todo=mongoose.model('todo',todoSchema)