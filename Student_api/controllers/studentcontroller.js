const Student = require("../models/studentModel");

/* GET /api/students */

exports.getStudents = async (req, res) => {
    const students = await Student.find();
    res.json(students);
};


/* GET /api/students/:id */

exports.getStudentById = async (req, res) => {
    const student = await Student.findById(req.params.id);
    res.json(student);
};


/* POST /api/students */

exports.addStudent = async (req, res) => {

    const { stud_id, name, marks1, marks2, marks3 } = req.body;

    const total = marks1 + marks2 + marks3;

    const student = new Student({
        stud_id,
        name,
        marks1,
        marks2,
        marks3,
        tot: total
    });

    await student.save();

    res.json(student);
};


/* PATCH /api/students/:id */

exports.updateStudent = async (req, res) => {

    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(student);
};


/* DELETE /api/students/:id */

exports.deleteStudent = async (req, res) => {

    await Student.findByIdAndDelete(req.params.id);

    res.send("Student deleted successfully");
};