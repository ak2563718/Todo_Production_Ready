import express from 'express'
import mongoose from 'mongoose';
import dotenv from 'dotenv'
import todoroutes from './routes/todoroutes.js'
import cors from 'cors'
import path from 'path';

const app=express();
dotenv.config()
const _dirname=path.resolve()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use('/api/todo',todoroutes)

app.use(express.static(path.join(_dirname,"/frontend/dist")))
app.get((req,res)=>{
    res.sendFile(path.resolve(_dirname,"frontend","dist","index.html"))
})

const uri=process.env.MONGO_URI;
mongoose.connect(uri)
.then(()=>{
    const port=process.env.PORT;
    app.listen(port,()=>{
        console.log(`server is running at Port :${port}`)
    })
    console.log('Database connected Successfully..!')
})