import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function TeamRegister() {
  const navigate = useNavigate();
  const [teamName, setTeamName] = useState("");
  const [teamLead, setTeamLead] = useState("");
  const [department, setDepartment] = useState("");
  const [members, setMembers] = useState("");

  const handleRegisterTeam = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post("/api/teams", {
        teamName,
        teamLead,
        department,
        members,
      });

      if (response.data.success) {
        alert("Team Registered! Team ID: " + response.data.team.teamId);
        navigate("/team/dashboard");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] p-6 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">
            Team Management System - Team Registration
          </h1>
          <button
            type="button"
            onClick={() => navigate("/team/dashboard")}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-4 py-2 rounded-lg"
          >
            Go to Team Dashboard →
          </button>
        </div>

        <form onSubmit={handleRegisterTeam} className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-base font-semibold text-gray-800">Register New Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Team Name (e.g. Alpha Squad)"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              required
              className="border border-gray-300 p-2.5 rounded-lg text-sm"
            />
            <input
              type="text"
              placeholder="Team Lead Name"
              value={teamLead}
              onChange={(e) => setTeamLead(e.target.value)}
              required
              className="border border-gray-300 p-2.5 rounded-lg text-sm"
            />
            <input
              type="text"
              placeholder="Department / Domain (e.g. Full Stack)"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
              className="border border-gray-300 p-2.5 rounded-lg text-sm"
            />
            <input
              type="text"
              placeholder="Members (e.g. Reshma, Niki, Arun)"
              value={members}
              onChange={(e) => setMembers(e.target.value)}
              required
              className="border border-gray-300 p-2.5 rounded-lg text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg"
          >
            Register Team
          </button>
        </form>
      </div>
    </div>
  );
}

export default TeamRegister;
