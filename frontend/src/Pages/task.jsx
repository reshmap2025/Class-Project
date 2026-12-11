import { useState, useEffect } from "react";
import API from "../components/api";

function Tasks() {
  const loggedUserId = localStorage.getItem("userId") || "";
  const loggedUserName = localStorage.getItem("userName") || "";

  const [userId, setUserId] = useState("");
  const [nurseName, setNurseName] = useState("");
  const [floor, setFloor] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [status, setStatus] = useState("Pending");

  const [searchUserId, setSearchUserId] = useState(loggedUserId);
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = async (idToFetch) => {
    const targetId = (idToFetch !== undefined ? idToFetch : searchUserId).trim();
    if (!targetId) {
      setTasks([]);
      return;
    }
    try {
      const response = await API.get(`/api/tasks/${targetId}`);
      if (response.data.success) {
        setTasks(response.data.tasks);
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (loggedUserId) {
      setSearchUserId(loggedUserId);
      fetchTasks(loggedUserId);
    }
  }, [loggedUserId]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post("/api/tasks", {
        userId,
        nurseName,
        floor,
        taskDescription,
        timeSlot,
        status,
      });

      if (response.data.success) {
        alert("Task Assigned! Task ID: " + response.data.task.taskId);
        const createdUserId = userId.trim();
        setSearchUserId(createdUserId);
        fetchTasks(createdUserId);

        setUserId("");
        setNurseName("");
        setFloor("");
        setTaskDescription("");
        setTimeSlot("");
        setStatus("Pending");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      const response = await API.delete(`/api/tasks/${taskId}`);
      if (response.data.success) {
        setTasks(tasks.filter((t) => t.taskId !== taskId));
        alert("Task deleted successfully!");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    try {
      const response = await API.put(`/api/tasks/${editingTask.taskId}`, editingTask);
      if (response.data.success) {
        setTasks(tasks.map((t) => (t.taskId === editingTask.taskId ? response.data.task : t)));
        setEditingTask(null);
        alert("Task updated successfully!");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-xl font-bold text-gray-800">Hospital Nurse Task Allocation</h1>
          {loggedUserId && (
            <div className="bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded text-xs text-indigo-800 flex items-center gap-2">
              <span>User: <b>{loggedUserName}</b> | ID: <b>{loggedUserId}</b></span>
              <button type="button" onClick={() => setUserId(loggedUserId)} className="bg-indigo-600 text-white px-2 py-0.5 rounded">
                Use My ID
              </button>
            </div>
          )}
        </div>

        <form onSubmit={handleCreateTask} className="bg-white p-5 rounded-lg shadow-sm border space-y-3">
          <h2 className="text-sm font-semibold text-gray-700">1. Allocate New Nurse Task</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input type="text" placeholder="Nurse User ID (e.g. 05)" value={userId} onChange={(e) => setUserId(e.target.value)} required className="border p-2 rounded text-sm" />
            <input type="text" placeholder="Nurse Name" value={nurseName} onChange={(e) => setNurseName(e.target.value)} required className="border p-2 rounded text-sm" />
            <input type="text" placeholder="Floor (e.g. 1st Floor)" value={floor} onChange={(e) => setFloor(e.target.value)} required className="border p-2 rounded text-sm" />
            <input type="text" placeholder="Task Description" value={taskDescription} onChange={(e) => setTaskDescription(e.target.value)} required className="border p-2 rounded text-sm" />
            <input type="text" placeholder="Time Slot (10am - 12pm)" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} required className="border p-2 rounded text-sm" />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="border p-2 rounded text-sm bg-white">
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <button type="submit" className="bg-emerald-600 text-white text-sm px-4 py-2 rounded font-medium">Allocate Task</button>
        </form>

        <div className="bg-white p-4 rounded-lg shadow-sm border flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">2. View Nurse Tasks:</span>
          <input type="text" placeholder="Enter Nurse User ID" value={searchUserId} onChange={(e) => setSearchUserId(e.target.value)} className="border p-2 rounded text-sm w-60" />
          <button type="button" onClick={() => fetchTasks()} className="bg-slate-800 text-white text-sm px-4 py-2 rounded font-medium">View Tasks</button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-white text-xs uppercase">
              <tr>
                <th className="p-3">Task ID</th>
                <th className="p-3">User ID</th>
                <th className="p-3">Nurse</th>
                <th className="p-3">Floor</th>
                <th className="p-3">Task</th>
                <th className="p-3">Time</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {tasks.length === 0 ? (
                <tr><td colSpan="8" className="p-4 text-center text-gray-500">No tasks found for this User ID.</td></tr>
              ) : (
                tasks.map((t) => (
                  <tr key={t.taskId} className="hover:bg-gray-50">
                    <td className="p-3 font-bold">{t.taskId}</td>
                    <td className="p-3">{t.userId}</td>
                    <td className="p-3 font-medium">{t.nurseName}</td>
                    <td className="p-3">{t.floor}</td>
                    <td className="p-3">{t.taskDescription}</td>
                    <td className="p-3">{t.timeSlot}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${t.status === "Completed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="p-3 flex gap-2">
                      <button type="button" onClick={() => setEditingTask({ ...t })} className="bg-blue-600 text-white text-xs px-2.5 py-1 rounded">Edit</button>
                      <button type="button" onClick={() => handleDeleteTask(t.taskId)} className="bg-red-500 text-white text-xs px-2.5 py-1 rounded">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {editingTask && (
          <form onSubmit={handleUpdateTask} className="bg-white p-5 rounded-lg shadow-sm border border-blue-300 space-y-3">
            <h2 className="text-sm font-bold text-gray-800">4. Edit / Update Task ({editingTask.taskId})</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input type="text" value={editingTask.nurseName} onChange={(e) => setEditingTask({ ...editingTask, nurseName: e.target.value })} required className="border p-2 rounded text-sm" />
              <input type="text" value={editingTask.floor} onChange={(e) => setEditingTask({ ...editingTask, floor: e.target.value })} required className="border p-2 rounded text-sm" />
              <input type="text" value={editingTask.taskDescription} onChange={(e) => setEditingTask({ ...editingTask, taskDescription: e.target.value })} required className="border p-2 rounded text-sm" />
              <input type="text" value={editingTask.timeSlot} onChange={(e) => setEditingTask({ ...editingTask, timeSlot: e.target.value })} required className="border p-2 rounded text-sm" />
              <select value={editingTask.status} onChange={(e) => setEditingTask({ ...editingTask, status: e.target.value })} className="border p-2 rounded text-sm bg-white">
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-emerald-600 text-white text-sm px-4 py-1.5 rounded font-medium">Update Task</button>
              <button type="button" onClick={() => setEditingTask(null)} className="bg-gray-400 text-white text-sm px-4 py-1.5 rounded font-medium">Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Tasks;
