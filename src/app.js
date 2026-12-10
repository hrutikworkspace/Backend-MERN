const express = require("express");
const noteModel = require("./model/model.type");

const app = express(); // store the instance of server and store in a varible
app.use(express.json()); // it's a work as a middleware to parse the incoming request body in JSON format and make it available in req.body

app.post("/notes", async (req, res) => {
  try {
    const data = req.body;

    if (!data || Object.keys(data).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Request body cannot be empty",
      });
    }

    const noteData = await noteModel.create(data);

    return res.status(201).json({
      success: true,
      message: "Note created successfully",
      data: noteData,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(422).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.get("/notes", async (req, res) => {
  try {
    const data = req.body;

    const getAllData = await noteModel.find(data);

    res.status(200).json({
      success: true,
      message: "Notes fetched successfully",
      data: getAllData,
    });
  } catch (error) {
    res.send(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.delete("/notes/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const deleteData = await noteModel.findByIdAndDelete(id);

    if (!deleteData) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    
    res.status(200).json({
      success: true,
      message: "Notes deleted successfully",
      // data: deleteData,
    });
  } catch (error) {
    res.send(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.patch("/notes/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;

    const updatedNote = await noteModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!updatedNote) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note updated successfully",
      data: updatedNote,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

module.exports = app; // export the instance of server to use in other files
