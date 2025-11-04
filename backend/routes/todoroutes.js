import express from 'express'
import { addTodo, deletetodo, gettodo, updatetodo } from '../controllers/todo.controllers.js';

const router=express.Router()
router.post('/addtodo',addTodo)
router.get('/gettodo',gettodo)
router.patch('/updatetodo/:id',updatetodo)
router.delete('/deletetodo/:id',deletetodo)

export default router;