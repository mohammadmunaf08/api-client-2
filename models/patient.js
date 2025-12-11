const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    name:{type: String, required: true},
    age: {type: Number, required: true},
    contact: {type: String},
    medicalHistory: { type: [String],
    default: []}
})

module.exports = mongoose.model('Patient', patientSchema);