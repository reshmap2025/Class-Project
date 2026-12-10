
import { useState } from "react";
import API from "../api";

function Tasks() {

  const [userId, setUserId] = useState("");
  const [nurseName, setNurseName] = useState("");
  const [floor, setFloor] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [timeSlot, setTimeSlot] = useState("");

  const [searchUserId, setSearchUserId] = useState("");
  const [tasks, setTasks] = useState([]);
  const [searched, setSearched] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Assign Task
  const handleCreateTask = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/api/tasks", {
        userId, nurseName, floor, taskDescription, timeSlot
      });

      if (response.data.success) {
        alert("Task Assigned! ID: " + response.data.task.taskId);

        if (searchUserId.trim() === userId.trim()) {
          fetchTasks(searchUserId);
        }

        setUserId("");
        setNurseName("");
        setFloor("");
        setTaskDescription("");
        setTimeSlot("");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  // View Tasks
  const fetchTasks = async (id) => {
    const targetId = (id || searchUserId).trim();

    if (!targetId) {
      alert("Enter Nurse User ID");
      return;
    }

    try {
      const response = await API.get(`/api/tasks/${targetId}`);

      if (response.data.success) {
        setTasks(response.data.tasks);
        setSearchUserId(targetId);
        setSearched(true);
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  // Delete Task
  const handleDeleteTask = async (taskId) => {
    try {
      const response = await API.delete(`/api/tasks/${taskId}`);

      if (response.data.success) {
        setTasks(tasks.filter((task) => task.taskId !== taskId));
        alert("Task deleted successfully!");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  // Update Task
  const handleUpdateTask = async (e) => {
    e.preventDefault();

    try {
      const response = await API.put(
        `/api/tasks/${editingTask.taskId}`,
        editingTask
      );

      if (response.data.success) {
        setTasks(tasks.map((task) =>
          task.taskId === editingTask.taskId ? response.data.task : task
        ));

        setEditingTask(null);
        alert("Task updated successfully!");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-6 flex flex-col items-center gap-8">

      <h1 className="text-3xl font-bold text-indigo-700 mt-4">
        HOSPITAL NURSE TASK PORTAL
      </h1>

      {/* Assign Task */}
      <form onSubmit={handleCreateTask}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl flex flex-col gap-3">

        <h2 className="text-xl font-bold text-indigo-700">
          1. ADMIN: ASSIGN TASK
        </h2>

        <input type="text" placeholder="Nurse User ID"
          value={userId} onChange={(e) => setUserId(e.target.value)}
          required className="border p-3 rounded-lg" />

        <input type="text" placeholder="Nurse Name"
          value={nurseName} onChange={(e) => setNurseName(e.target.value)}
          required className="border p-3 rounded-lg" />

        <input type="text" placeholder="Floor / Ward"
          value={floor} onChange={(e) => setFloor(e.target.value)}
          required className="border p-3 rounded-lg" />

        <input type="text" placeholder="Task Description"
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          required className="border p-3 rounded-lg" />

        <input type="text" placeholder="Time Slot"
          value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}
          required className="border p-3 rounded-lg" />

        <button type="submit"
          className="bg-indigo-600 text-white p-3 rounded-lg font-semibold">
          Assign Task
        </button>
      </form>

      {/* View Tasks */}
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl">

        <h2 className="text-xl font-bold text-indigo-700 mb-4">
          2. NURSE: VIEW TASKS
        </h2>

        <div className="flex gap-3">
          <input type="text" placeholder="Enter Nurse User ID"
            value={searchUserId}
            onChange={(e) => setSearchUserId(e.target.value)}
            className="border p-3 rounded-lg w-full" />

          <button type="button" onClick={() => fetchTasks()}
            className="bg-indigo-600 text-white px-5 rounded-lg">
            View
          </button>
        </div>
      </div>

      {/* Display Tasks */}
      {searched && (
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-5xl">

          <h2 className="text-xl font-bold text-indigo-700 mb-4">
            3. ASSIGNED TASKS - {searchUserId}
          </h2>

          {tasks.length === 0 ? (
            <p className="text-red-500">No tasks found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-indigo-600 text-white">
                    <th className="p-3">Task ID</th>
                    <th className="p-3">Nurse ID</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Floor</th>
                    <th className="p-3">Task</th>
                    <th className="p-3">Time</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.taskId} className="border-b">

                      <td className="p-3">{task.taskId}</td>
                      <td className="p-3">{task.userId}</td>
                      <td className="p-3">{task.nurseName}</td>
                      <td className="p-3">{task.floor}</td>
                      <td className="p-3">{task.taskDescription}</td>
                      <td className="p-3">{task.timeSlot}</td>
                      <td className="p-3">{task.status}</td>

                      <td className="p-3">
                        <div className="flex gap-2">
                          <button type="button"
                            onClick={() => setEditingTask({ ...task })}
                            className="bg-yellow-500 text-white px-3 py-1 rounded">
                            Edit
                          </button>

                          <button type="button"
                            onClick={() => handleDeleteTask(task.taskId)}
                            className="bg-red-500 text-white px-3 py-1 rounded">
                            Delete
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Edit Task */}
      {editingTask && (
        <form onSubmit={handleUpdateTask}
          className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl flex flex-col gap-3">

          <h2 className="text-xl font-bold text-indigo-700">
            4. EDIT / UPDATE TASK
          </h2>

          <input type="text" value={editingTask.nurseName}
            onChange={(e) => setEditingTask({ ...editingTask, nurseName: e.target.value })}
            required className="border p-3 rounded-lg" />

          <input type="text" value={editingTask.floor}
            onChange={(e) => setEditingTask({ ...editingTask, floor: e.target.value })}
            required className="border p-3 rounded-lg" />

          <input type="text" value={editingTask.taskDescription}
            onChange={(e) => setEditingTask({ ...editingTask, taskDescription: e.target.value })}
            required className="border p-3 rounded-lg" />

          <input type="text" value={editingTask.timeSlot}
            onChange={(e) => setEditingTask({ ...editingTask, timeSlot: e.target.value })}
            required className="border p-3 rounded-lg" />

          <select value={editingTask.status}
            onChange={(e) => setEditingTask({ ...editingTask, status: e.target.value })}
            className="border p-3 rounded-lg">

            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>

          <button type="submit"
            className="bg-indigo-600 text-white p-3 rounded-lg">
            Update Task
          </button>

          <button type="button" onClick={() => setEditingTask(null)}
            className="bg-gray-400 text-white p-3 rounded-lg">
            Cancel
          </button>
        </form>
      )}

    </div>
  );
}

export default Tasks;
