import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

const getErrorMessage = (error) => {
  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.message ||
    "Something went wrong"
  );
};

export const getTasks = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const createTask = async (taskData) => {
  try {
    const response = await axios.post(API_URL, taskData);
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const updateTask = async (taskId, taskData) => {
  try {
    if (!taskId) {
      throw new Error("Task ID is missing");
    }

    const response = await axios.put(`${API_URL}/${taskId}`, taskData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Update task error:", error.response?.data || error.message);

    throw new Error(getErrorMessage(error));
  }
};

export const deleteTask = async (taskId) => {
  try {
    if (!taskId) {
      throw new Error("Task ID is missing");
    }

    const response = await axios.delete(`${API_URL}/${taskId}`);
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};
