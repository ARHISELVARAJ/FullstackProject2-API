const express=require("express");
const app=express();

app.use(express.json());

let students = [
    {
        id: 1,
        name: "Arhi",
        department: "CSE"
    },
    {
        id: 2,
        name: "John",
        department: "IT"
    }
];

//get all students

app.get("/students",(req,res)=>{
    res.status(200).json(students);
});

//get student by id

app.get("/students/:id",(req,res)=>{
    const id=parseInt(req.params.id);

    const student=students.find(s=>s.id===id);
    if(!student){
        res.status(404).json({
            message:"student not found"
        });
    }
    res.status(200).json(student);
});

//create student

app.post("/students",(req,res)=>{
    const {name,department}=req.body;

    if(!name || !department){
        return res.status(400).json({
            message:"Name and department are required"
        });
    }

    const newStudent={
        id:students.length+1,
        name,
        department
    };

    students.push(newStudent);

    res.status(201).json({
        message:"Student created successfully",
        student:newStudent
    });
});

//update student

app.put("/students/:id",(req,res)=>{
    const id=parseInt(req.params.id);

    const student=students.find(s=>s.id===id);
    if(!student){
        return res.status(404).json({
            message:"Student not found"
        });
    }
    const{name,department}=req.body;
    if (name) {
        student.name = name;
    }

    if (department) {
        student.department = department;
    }

    res.status(200).json({
        message:"Student data updated",
        student
    })
});

//delete student

app.delete("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = students.findIndex(
        s => s.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`server running on ${PORT}`);
    });
}

module.exports = app;