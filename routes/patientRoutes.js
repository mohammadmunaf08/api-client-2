const express = require('express');

const route = express.Router();

const Patient = require('../models/patient');

route.post('/patients', async (req, res) => {
    try{
        const newPatient = await Patient.create(req.body);
        res.status(200).json(newPatient);
    }catch(err){
        res.status(400).json({message: err.message})
    }
})

// route for updating 
route.put('/patients/:id', async (req, res) => {
    try{
        const updatePatient = await Patient.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(!updatePatient){
                  return res.status(404).json({ message: "Patient not found" });

        }

        res.status(200).json(updatePatient);
    }catch(err){
        res.status(400).json({message: err.message});
    }
})






module.exports = route;
