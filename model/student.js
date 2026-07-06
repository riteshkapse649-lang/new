const mongoose = require("mongoose")
const { type } = require("node:os")

const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    idNo:{
        type:String,
        required:true
    }
},{timestamps:true})

module.exports = mongoose.model("student", studentSchema)