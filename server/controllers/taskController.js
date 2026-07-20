import mongoose from "mongoose";
import Task from "../models/Task.js";

export const getTasks = async (request, response) => {
  try {
    const tasks = await Task.find().sort({
      createdAt: -1,
    });

    response.status(200).json(tasks);
  } catch (error) {
    response.status(500).json({
      message: "Failed to retrieve tasks",
      error: error.message,
    });
  }
};

export const getTaskById = async (request, response) => {
  try {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response.status(400).json({
        message: "Invalid task ID",
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return response.status(404).json({
        message: "Task not found",
      });
    }

    response.status(200).json(task);
  } catch (error) {
    response.status(500).json({
      message: "Failed to retrieve the task",
      error: error.message,
    });
  }
};

export const createTask = async (request, response) => {
  try {
    const { title, description } = request.body;

    if (!title || !title.trim()) {
      return response.status(400).json({
        message: "Task title is required",
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || "",
      completed: false,
    });

    response.status(201).json(task);
  } catch (error) {
    response.status(500).json({
      message: "Failed to create task",
      error: error.message,
    });
  }
};

export const updateTask = async (request, response) => {
  try {
    const { id } = request.params;
    const { title, description, completed } = request.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response.status(400).json({
        message: "Invalid task ID",
      });
    }

    if (title !== undefined && (!title || !title.trim())) {
      return response.status(400).json({
        message: "Task title cannot be empty",
      });
    }

    const updateData = {};

    if (title !== undefined) {
      updateData.title = title.trim();
    }

    if (description !== undefined) {
      updateData.description = description.trim();
    }

    if (completed !== undefined) {
      updateData.completed = completed;
    }

    const updatedTask = await Task.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return response.status(404).json({
        message: "Task not found",
      });
    }

    response.status(200).json(updatedTask);
  } catch (error) {
    response.status(400).json({
      message: "Failed to update task",
      error: error.message,
    });
  }
};

export const deleteTask = async (request, response) => {
  try {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return response.status(400).json({
        message: "Invalid task ID",
      });
    }

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return response.status(404).json({
        message: "Task not found",
      });
    }

    response.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    response.status(500).json({
      message: "Failed to delete task",
      error: error.message,
    });
  }
};
