import { useState } from "react";
import API from "../components/api";

function UserDashboard() {
  const [searchUserId, setSearchUserId] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = async () => {
    const targetId = searchUserId.trim();
    if (!targetId) {
      alert("Please enter your User ID");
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

  const handleCompleteTask = async (task) => {
    try {
      const response = await API.put(`/api/tasks/${task.taskId}`, {
        ...task,
        status: "Completed",
      });
      if (response.data.success) {
        setTasks(tasks.map((t) => (t.taskId === task.taskId ? response.data.task : t)));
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
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] p-6 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-5 rounded-2xl shadow-sm mb-8 max-w-md mx-auto flex gap-2">
          <input
            type="text"
            placeholder="Enter Your User ID (e.g. U101)"
            value={searchUserId}
            onChange={(e) => setSearchUserId(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-blue-500"
          />
          <button
            type="button"
            onClick={fetchTasks}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg whitespace-nowrap"
          >
            View Tasks
          </button>
        </div>

        <h2 className="text-sm font-medium text-gray-700 mb-3">
          My Task List {searchUserId && `(User ID: ${searchUserId})`}
        </h2>

        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center text-sm text-gray-500">
              No tasks found. Enter your User ID above and click View Tasks.
            </div>
          ) : (
            tasks.map((t) => (
              <div key={t.taskId} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">{t.title}</h3>
                  <span className="text-xs text-gray-400">
                    Task ID: {t.taskId} | User ID: {t.userId}
                  </span>
                </div>

                <p className="text-sm text-gray-500 mt-1">{t.description}</p>
                <p className="text-xs text-gray-400 mt-1">Deadline: {t.deadline}</p>

                <div className="mt-2">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${t.status === "Completed" ? "bg-emerald-100 text-emerald-700" : "bg-orange-100 text-orange-600"}`}>
                    {t.status}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 mt-4">
                  <button type="button" onClick={() => setEditingTask({ ...t })} className="bg-[#b91c1c] hover:bg-red-800 text-white text-xs font-medium px-4 py-2 rounded-lg transition">
                    Edit
                  </button>
                  <button type="button" onClick={() => handleCompleteTask(t)} className="bg-[#2e7d32] hover:bg-green-800 text-white text-xs font-medium px-4 py-2 rounded-lg transition">
                    Complete
                  </button>
                  <button type="button" onClick={() => handleDeleteTask(t.taskId)} className="bg-[#e55353] hover:bg-red-600 text-white text-xs font-medium px-4 py-2 rounded-lg transition">
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {editingTask && (
          <form onSubmit={handleUpdateTask} className="bg-white p-6 rounded-2xl shadow-md border border-blue-200 mt-6 space-y-3">
            <h3 className="text-sm font-bold text-gray-800">
              Edit Task ({editingTask.taskId} - User ID: {editingTask.userId})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input type="text" placeholder="Task Title" value={editingTask.title} onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })} required className="border border-gray-300 p-2.5 rounded-lg text-sm" />
              <input type="text" placeholder="Description" value={editingTask.description} onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })} required className="border border-gray-300 p-2.5 rounded-lg text-sm" />
              <input type="text" placeholder="Deadline" value={editingTask.deadline} onChange={(e) => setEditingTask({ ...editingTask, deadline: e.target.value })} required className="border border-gray-300 p-2.5 rounded-lg text-sm" />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-600 text-white text-xs font-medium px-4 py-2 rounded-lg">Update Task</button>
              <button type="button" onClick={() => setEditingTask(null)} className="bg-gray-400 text-white text-xs font-medium px-4 py-2 rounded-lg">Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;
