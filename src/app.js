const express = require('express');
const app = express();
const studentModel = require("./model/student.model")


app.use(express.json())


app.post("/student", async (req, res) => {
    const data = req.body
    await studentModel.create({
        name: data.name,
        age: data.age,
        course: data.course
    })

    res.status(201).json({
        message: "Enrolled Successfully "
    })
})

app.get("/student", async (req, res) => {
    const data = await studentModel.find()

    res.status(200).json({
        message: "Fetched successfully",
        student: data
    })
})

app.delete("/student/:id", async (req, res) => {
    const id = req.params.id

    await studentModel.findByIdAndDelete(id)

    res.status(200).json({
        message: "Student deleted successfully"
    })
})


app.patch("/student/:id", async (req, res) => {

    const id = req.params.id

    await studentModel.findByIdAndUpdate(
        id,
        {
            course: req.body.course,
            age: req.body.age
        }
    )

    res.status(200).json({
        message: "Student updated successfully"
    })
})

module.exports = app;