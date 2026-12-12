
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function TeamDashboard() {
  const navigate = useNavigate();

  const [teams, setTeams] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [editingTeam, setEditingTeam] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTeams = async () => {
    try {
      const response = await API.get("/api/teams");

      if (response.data.success) {
        setTeams(response.data.teams || []);
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await API.get("/api/projects");
      setProjects(response.data.projects || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load projects");
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await API.get("/api/user/getusers");
      setUsers(response.data.data || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load users");
    }
  };

  useEffect(() => {
    fetchTeams();
    fetchProjects();
    fetchUsers();
  }, []);

  const handleDeleteTeam = async (teamId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this team?"
    );

    if (!confirmDelete) return;

    try {
      const response = await API.delete(`/api/teams/${teamId}`);

      if (response.data.success) {
        setTeams((previousTeams) =>
          previousTeams.filter((team) => team.teamId !== teamId)
        );

        alert("Team deleted successfully");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleEditClick = (team) => {
    setEditingTeam({
      teamId: team.teamId,
      project: team.project?._id || "",
      teamName: team.teamName || "",
      teamLead: team.teamLead?._id || "",
      department: team.department || "",
      members: team.members?.map((member) => member._id) || [],
    });
  };

  const handleMembersChange = (e) => {
    const selectedMembers = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setEditingTeam({
      ...editingTeam,
      members: selectedMembers,
    });
  };

  const handleUpdateTeam = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await API.put(
        `/api/teams/${editingTeam.teamId}`,
        {
          project: editingTeam.project,
          teamName: editingTeam.teamName,
          teamLead: editingTeam.teamLead,
          department: editingTeam.department,
          members: editingTeam.members,
        }
      );

      if (response.data.success) {
        setEditingTeam(null);
        await fetchTeams();
        alert("Team updated successfully");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF6F8] p-6 font-sans">
      <div className="max-w-5xl mx-auto">

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <h1 className="text-2xl font-bold text-[#29242A]">
            Team Dashboard
          </h1>

          <button
            type="button"
            onClick={() => navigate("/team/register")}
            className="bg-[#60434F] hover:bg-[#29242A] text-white px-4 py-2 rounded-lg text-sm"
          >
            + Register New Team
          </button>
        </div>

        <h2 className="text-lg font-semibold text-[#60434F] mb-4">
          Registered Teams ({teams.length})
        </h2>

        <div className="space-y-4">
          {teams.length === 0 ? (
            <div className="bg-white p-6 rounded-2xl shadow text-center text-gray-500">
              No teams registered yet.
            </div>
          ) : (
            teams.map((team) => (
              <div
                key={team.teamId}
                className="bg-white p-6 rounded-2xl shadow border border-[#F4C9D5]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-[#60434F]">
                    {team.teamName}
                  </h3>

                  <span className="text-xs text-gray-500">
                    Team ID: {team.teamId}
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-sm text-gray-700">
                  <p>
                    <b>Project:</b>{" "}
                    {team.project?.projectName || "Not available"}
                  </p>

                  <p>
                    <b>Team Lead:</b>{" "}
                    {team.teamLead?.name || "Not available"}
                  </p>

                  <p>
                    <b>Department:</b> {team.department}
                  </p>

                  <div>
                    <b>Team Members:</b>

                    {team.members?.length > 0 ? (
                      <ul className="list-disc ml-6 mt-1">
                        {team.members.map((member) => (
                          <li key={member._id}>
                            {member.name} ({member.email})
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-500 mt-1">
                        No members assigned.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 mt-5">
                  <button
                    type="button"
                    onClick={() => handleEditClick(team)}
                    className="bg-[#60434F] hover:bg-[#29242A] text-white px-4 py-2 rounded-lg text-sm"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteTeam(team.teamId)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {editingTeam && (
          <form
            onSubmit={handleUpdateTeam}
            className="bg-white p-6 rounded-2xl shadow border border-[#F4C9D5] mt-6 space-y-4"
          >
            <h3 className="text-lg font-semibold text-[#60434F]">
              Edit Team ({editingTeam.teamId})
            </h3>

            <div>
              <label className="block text-sm font-medium mb-2">
                Select Project
              </label>

              <select
                value={editingTeam.project}
                onChange={(e) =>
                  setEditingTeam({
                    ...editingTeam,
                    project: e.target.value,
                  })
                }
                required
                className="w-full border p-3 rounded-lg"
              >
                <option value="">Choose Project</option>

                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.projectName}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              placeholder="Team Name"
              value={editingTeam.teamName}
              onChange={(e) =>
                setEditingTeam({
                  ...editingTeam,
                  teamName: e.target.value,
                })
              }
              required
              className="w-full border p-3 rounded-lg"
            />

            <div>
              <label className="block text-sm font-medium mb-2">
                Select Team Lead
              </label>

              <select
                value={editingTeam.teamLead}
                onChange={(e) =>
                  setEditingTeam({
                    ...editingTeam,
                    teamLead: e.target.value,
                  })
                }
                required
                className="w-full border p-3 rounded-lg"
              >
                <option value="">Choose Team Lead</option>

                {users.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name} ({user.email})
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              placeholder="Department"
              value={editingTeam.department}
              onChange={(e) =>
                setEditingTeam({
                  ...editingTeam,
                  department: e.target.value,
                })
              }
              required
              className="w-full border p-3 rounded-lg"
            />

            <div>
              <label className="block text-sm font-medium mb-2">
                Select Team Members
              </label>

              <select
                multiple
                value={editingTeam.members}
                onChange={handleMembersChange}
                className="w-full border p-3 rounded-lg min-h-36"
              >
                {users.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name} ({user.email})
                  </option>
                ))}
              </select>

              <p className="text-xs text-gray-500 mt-1">
                Hold the Ctrl key to select multiple members.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="bg-[#60434F] hover:bg-[#29242A] disabled:opacity-50 text-white px-5 py-2 rounded-lg"
              >
                {loading ? "Updating..." : "Update Team"}
              </button>

              <button
                type="button"
                onClick={() => setEditingTeam(null)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}

export default TeamDashboard;
