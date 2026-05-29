require('dotenv').config()
const express=require('express')
const dbCon=require('./app/config/db')
const employeeRoutes=require('./app/routes/employeeRoutes')

const app=express()
const port=5000
dbCon()
app.use(express.json())
app.use("/api/employees",employeeRoutes)

app.listen(port,()=>{
    console.log(`app listning on ${port}`)
})