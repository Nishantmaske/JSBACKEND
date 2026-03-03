require('dotenv').config()

const express = require ("express")

const app = express()

port = 3000

app.get("/", (req,res) =>{
    res.send("Hello from HomePage")
})

app.get("/twitter", (req,res) =>{
    res.send("Hello from twitter")
})

app.get("/login", (req,res) =>{
    res.send("<h2>Please Login</h2>")
})

app.get("/youtube", (req,res) =>{
    res.send("<h2>Chai aur code</h2>")
})

app.listen(process.env.PORT, ()=>
{
    console.log(`Express server running on ${3000}`)
})