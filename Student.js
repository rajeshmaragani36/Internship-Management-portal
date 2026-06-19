const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
{
    studentId: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String
    },

    department: {
        type: String,
        required: true
    },

    year: {
        type: Number
    },

    college: {
        type: String
    },

    internshipStatus: {
        type: String,
        default: "Active"
    },

    joiningDate: {
        type: Date,
        default: Date.now
    }
},
{
    timestamps: true
});

module.exports =
mongoose.model(
    "Student",
    StudentSchema
);