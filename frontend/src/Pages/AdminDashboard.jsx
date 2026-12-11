import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function AdminDashboard() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("Pending");

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post("/api/tasks", {
        userId,
        userName,
        title,
        description,
        deadline,
        status,
      });

      if (response.data.success) {
        alert("Task Assigned! Task ID: " + response.data.task.taskId);
        setUserId("");
        setUserName("");
        setTitle("");
        setDescription("");
        setDeadline("");
        setStatus("Pending");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] p-6 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-xl font-bold text-gray-800">
            Task & Team Management - Admin Dashboard
          </h1>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate("/team/register")}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-3 py-2 rounded-lg"
            >
              + Register Team
            </button>
            <button
              type="button"
              onClick={() => navigate("/team/dashboard")}
              className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-medium px-3 py-2 rounded-lg"
            >
              Team Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate("/user/dashboard")}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-2 rounded-lg"
            >
              User Task Dashboard →
            </button>
          </div>
        </div>

        <form onSubmit={handleCreateTask} className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-base font-semibold text-gray-800">Assign New Task</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input type="text" placeholder="User ID (e.g. U101)" value={userId} onChange={(e) => setUserId(e.target.value)} required className="border border-gray-300 p-2.5 rounded-lg text-sm" />
            <input type="text" placeholder="User Name" value={userName} onChange={(e) => setUserName(e.target.value)} required className="border border-gray-300 p-2.5 rounded-lg text-sm" />
            <input type="text" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} required className="border border-gray-300 p-2.5 rounded-lg text-sm" />
            <input type="text" placeholder="Deadline / Time Slot" value={deadline} onChange={(e) => setDeadline(e.target.value)} required className="border border-gray-300 p-2.5 rounded-lg text-sm" />
          </div>
          <input type="text" placeholder="Task Description" value={description} onChange={(e) => setDescription(e.target.value)} required className="w-full border border-gray-300 p-2.5 rounded-lg text-sm" />
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg">
            Assign Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminDashboard;
