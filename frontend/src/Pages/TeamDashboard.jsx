import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function TeamDashboard() {
  const navigate = useNavigate();
  const [teams, setTeams] = useState([]);
  const [editingTeam, setEditingTeam] = useState(null);

  const fetchTeams = async () => {
    try {
      const response = await API.get("/api/teams");
      if (response.data.success) {
        setTeams(response.data.teams);
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleDeleteTeam = async (teamId) => {
    try {
      const response = await API.delete(`/api/teams/${teamId}`);
      if (response.data.success) {
        setTeams(teams.filter((t) => t.teamId !== teamId));
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleUpdateTeam = async (e) => {
    e.preventDefault();
    try {
      const response = await API.put(`/api/teams/${editingTeam.teamId}`, editingTeam);
      if (response.data.success) {
        setTeams(teams.map((t) => (t.teamId === editingTeam.teamId ? response.data.team : t)));
        setEditingTeam(null);
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] p-6 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-800">
            Team Management System - Team Dashboard
          </h1>
          <button
            type="button"
            onClick={() => navigate("/team/register")}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-4 py-2 rounded-lg"
          >
            + Register New Team
          </button>
        </div>

        <h2 className="text-sm font-medium text-gray-700 mb-3">
          Registered Teams ({teams.length})
        </h2>

        <div className="space-y-4">
          {teams.length === 0 ? (
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center text-sm text-gray-500">
              No teams registered yet. Click "+ Register New Team" to add one.
            </div>
          ) : (
            teams.map((t) => (
              <div key={t.teamId} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">{t.teamName}</h3>
                  <span className="text-xs text-gray-400">Team ID: {t.teamId}</span>
                </div>

                <p className="text-sm text-gray-600 mt-1">
                  <b>Team Lead:</b> {t.teamLead} | <b>Department:</b> {t.department}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  <b>Members:</b> {t.members}
                </p>

                <div className="flex items-center gap-2.5 mt-4">
                  <button
                    type="button"
                    onClick={() => setEditingTeam({ ...t })}
                    className="bg-[#b91c1c] hover:bg-red-800 text-white text-xs font-medium px-4 py-2 rounded-lg transition"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTeam(t.teamId)}
                    className="bg-[#e55353] hover:bg-red-600 text-white text-xs font-medium px-4 py-2 rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {editingTeam && (
          <form onSubmit={handleUpdateTeam} className="bg-white p-6 rounded-2xl shadow-md border border-blue-200 mt-6 space-y-3">
            <h3 className="text-sm font-bold text-gray-800">
              Edit Team ({editingTeam.teamId})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Team Name"
                value={editingTeam.teamName}
                onChange={(e) => setEditingTeam({ ...editingTeam, teamName: e.target.value })}
                required
                className="border border-gray-300 p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="Team Lead"
                value={editingTeam.teamLead}
                onChange={(e) => setEditingTeam({ ...editingTeam, teamLead: e.target.value })}
                required
                className="border border-gray-300 p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="Department"
                value={editingTeam.department}
                onChange={(e) => setEditingTeam({ ...editingTeam, department: e.target.value })}
                required
                className="border border-gray-300 p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="Members"
                value={editingTeam.members}
                onChange={(e) => setEditingTeam({ ...editingTeam, members: e.target.value })}
                required
                className="border border-gray-300 p-2.5 rounded-lg text-sm"
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-600 text-white text-xs font-medium px-4 py-2 rounded-lg">
                Update Team
              </button>
              <button type="button" onClick={() => setEditingTeam(null)} className="bg-gray-400 text-white text-xs font-medium px-4 py-2 rounded-lg">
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
