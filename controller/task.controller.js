import { Task } from "../model/task.model.js";
import { createTaskSchema, updateTaskSchema } from "../validator/task.validator.js";

export const createTask = async (req, res) => {
    const { error, value } = createTaskSchema.validate(req.body)

    if(error) {
        res.status(400).json({
            message: "Bad Request Body"
        })
        return;
    }

  try {
    const task = await Task.create({
        ...value,
        user: { _id: req.user.id }
    });

    return res.status(201).json({
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const userId = req.user.id;

    const tasks = await Task.find({ user: { _id: userId }});

    return res.status(200).json({
      message: "Tasks fetched successfully",
      data: tasks,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getAllTask = async (req, res) => {
  try {
    const tasks = await Task.find();

    return res.status(200).json({
      message: "Tasks fetched successfully",
      data: tasks,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    return res.status(200).json({
      message: "Task fetched successfully",
      data: task,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const updateTask = async (req, res) => {
    const { error, value } = updateTaskSchema.validate(req.body)
    
    if(error) {
        res.status(400).json({
            message: "Bad Request Body"
        })
        return;
    }

  try {
    const { id } = req.params;

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      value,
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    return res.status(200).json({
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    return res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
