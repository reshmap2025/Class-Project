
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF6F8] p-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">

        <h1 className="text-2xl font-bold text-[#29242A]">
          Admin Dashboard
        </h1>

        <p className="text-[#60434F]">
          Manage your projects, teams and tasks from here.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Project Management */}
          <div className="bg-white p-6 rounded-2xl shadow space-y-3">
            <h2 className="text-lg font-semibold text-[#60434F]">
              Project Management
            </h2>
            <p className="text-sm text-gray-600">
              Create, view and manage projects.
            </p>
            <button
              onClick={() => navigate("/admin/projects")}
              className="bg-[#60434F] hover:bg-[#29242A] text-white px-5 py-2 rounded-lg"
            >
              Manage Projects
            </button>
          </div>

          {/* Team Management */}
          <div className="bg-white p-6 rounded-2xl shadow space-y-3">
            <h2 className="text-lg font-semibold text-[#60434F]">
              Team Management
            </h2>
            <p className="text-sm text-gray-600">
              Register and manage project teams.
            </p>
            <button
              onClick={() => navigate("/team/register")}
              className="bg-[#60434F] hover:bg-[#29242A] text-white px-5 py-2 rounded-lg"
            >
              + Register Team
            </button>
          </div>

          {/* Task Management */}
          <div className="bg-white p-6 rounded-2xl shadow space-y-3">
            <h2 className="text-lg font-semibold text-[#60434F]">
              Task Management
            </h2>
            <p className="text-sm text-gray-600">
              Create, assign and manage team tasks.
            </p>
            <button
              onClick={() => navigate("/admin/tasks")}
              className="bg-[#60434F] hover:bg-[#29242A] text-white px-5 py-2 rounded-lg"
            >
              Manage Tasks
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
