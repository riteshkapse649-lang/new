 
const Student = require("../model/student")

exports.getStudent = async (req,res) => {
    try {
        const data = await Student.find()
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true, message:error.message})
    }
}

exports.postStudent = async (req,res) => {
    try {
       const data = await Student.create(req.body) 
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true, message:error.message})
    }
}

exports.putStudent = async (req,res) => {
    try {
        const data = await Student.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true, message:error.message})
    }
}

exports.deleteStudent = async (req,res) => {
    try {
               const data = await Student.findByIdAndDelete(req.params.id)
               res.json({erros:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true, message:error.message})
    }
}
