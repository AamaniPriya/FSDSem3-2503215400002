
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));


const studentSchema = new mongoose.Schema({
    name: String,
    rollno: Number,
    course: String
});

// Student Model
const Student = mongoose.model('Student', studentSchema);

// Append Student
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.send("Student Added Successfully");
    }
    catch (err) {
        res.status(500).send(err.message);
    }
});

// Display Students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.listen(5003, () => {
    console.log("Server running on port 5003");
});
