const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");


/* GET /students */

router.get("/students", (req, res) => {
    res.send("Student Home Page");
});


/* GET /api/students */

router.get("/api/students", studentController.getStudents);


/* GET /api/students/:id */

router.get("/api/students/:id", studentController.getStudentById);


/* POST /api/students */

router.post("/api/students", studentController.addStudent);


/* PATCH /api/students/:id */

router.patch("/api/students/:id", studentController.updateStudent);


/* DELETE /api/students/:id */

router.delete("/api/students/:id", studentController.deleteStudent);


module.exports = router;