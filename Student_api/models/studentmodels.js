const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

    stud_id: {
        type: Number,
        required: true
    },

    name: {
        type: String,
        required: true
    },

    marks1: {
        type: Number,
        required: true
    },

    marks2: {
        type: Number,
        required: true
    },

    marks3: {
        type: Number,
        required: true
    },

    tot: {
        type: Number
    }

});

module.exports = mongoose.model("Student", studentSchema);