const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require('dns').setServers(['8.8.8.8', '1.1.1.1']);//imp
require("dotenv/config")
const app = express()
const studentRoute = require("./routes/studentRoutes")


app.use(express.json())
app.use(cors())

app.get("/",(req,res) =>{
    res.send("home")
})
app.use("/api/student",studentRoute)


app.listen(5000)

async function db() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.STATES.connected);
    } catch (error) {
        console.log(error.message);
    }
}

db()
