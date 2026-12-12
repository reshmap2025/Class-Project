
import { useState, useEffect } from "react";
import API from "../../components/api";

function ProjectManagement() {
  const [projects, setProjects] = useState([]);
  const [teams, setTeams] = useState([]);

  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [team, setTeam] = useState("");
  const [status, setStatus] = useState("Active");
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    try {
      const response = await API.get("/api/projects");
      setProjects(response.data.projects || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch projects");
    }
  };

  const fetchTeams = async () => {
    try {
      const response = await API.get("/api/teams");
      setTeams(response.data.teams || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch teams");
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchTeams();
  }, []);

  const handleCreateProject = async (e) => {
    e.preventDefault();

    if (!team) {
      alert("Please select a team");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/api/projects", {
        projectName,
        description,
        team,
        status,
      });

      if (response.data.success) {
        alert("Project created successfully!");

        setProjectName("");
        setDescription("");
        setTeam("");
        setStatus("Active");

        fetchProjects();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Project creation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    try {
      await API.delete(`/api/projects/${projectId}`);
      alert("Project deleted successfully!");
      fetchProjects();
    } catch (error) {
      alert(error.response?.data?.message || "Project deletion failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF6F8] p-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">

        <h1 className="text-2xl font-bold text-[#29242A]">
          Project Management
        </h1>

        <form
          onSubmit={handleCreateProject}
          className="bg-white p-6 rounded-2xl shadow space-y-4"
        >
          <h2 className="text-lg font-semibold text-[#60434F]">
            Create New Project
          </h2>

          <input
            type="text"
            placeholder="Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            required
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            placeholder="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full border p-3 rounded-lg"
          />

          <div>
            <label className="block text-sm font-medium mb-2">
              Choose Team
            </label>

            <select
              value={team}
              onChange={(e) => setTeam(e.target.value)}
              required
              className="w-full border p-3 rounded-lg"
            >
              <option value="">Select Registered Team</option>

              {teams.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.teamName}
                </option>
              ))}
            </select>

            {teams.length === 0 && (
              <p className="text-sm text-red-600 mt-2">
                No teams available. Register a team first.
              </p>
            )}
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border p-3 rounded-lg"
          >
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="On Hold">On Hold</option>
          </select>

          <button
            type="submit"
            disabled={loading || teams.length === 0}
            className="bg-[#60434F] text-white px-6 py-3 rounded-lg hover:bg-[#29242A] disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Project"}
          </button>
        </form>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold text-[#60434F] mb-4">
            All Projects ({projects.length})
          </h2>

          {projects.length === 0 ? (
            <p className="text-gray-500">No projects available.</p>
          ) : (
            <div className="space-y-3">
              {projects.map((project) => (
                <div
                  key={project._id}
                  className="border border-[#F4C9D5] rounded-xl p-4 flex justify-between items-center gap-4"
                >
                  <div>
                    <h3 className="font-semibold text-[#29242A]">
                      {project.projectName}
                    </h3>

                    <p className="text-sm text-gray-600">
                      {project.description}
                    </p>

                    <p className="text-sm text-[#60434F] mt-1">
                      Team: {project.team?.teamName || "N/A"}
                    </p>

                    <p className="text-sm text-[#60434F]">
                      Status: {project.status}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteProject(project.projectId)}
                    className="bg-red-600 text-white px-3 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default ProjectManagement;
