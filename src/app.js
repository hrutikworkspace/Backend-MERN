const express = require('express');
const noteModel = require('./model/model.type');

const app = express(); // store the instance of server and store in a varible
app.use(express.json()); // it's a work as a middleware to parse the incoming request body in JSON format and make it available in req.body


app.post('/notes', async (req, res) => {
    const data = req.body;
    await noteModel.create(data);
    res.status(201).json({
        message: "Notes created successfully"
    })
})

app.get("/notes", (req, res) => {
    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    })
})

app.delete('/notes/:id', (req,res) => {
    const id = req.params.id;
    delete notes[id];
    res.status(200).json({
        message: "Notes deleted successfully"
    })

})

app.patch('/notes/:id', (req, res) => {
    const id = req.params.id;
    const description = req.body;
    notes[id].description = description;
     res.status(200).json({
        message: "Notes updated successfully"
    })
})

module.exports = app; // export the instance of server to use in other files
