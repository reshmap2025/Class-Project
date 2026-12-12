
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function TeamRegister() {
  const navigate = useNavigate();

  const [teamName, setTeamName] = useState("");
  const [teamLead, setTeamLead] = useState("");
  const [members, setMembers] = useState(["", "", ""]);
  const [loading, setLoading] = useState(false);

  const handleMemberChange = (index, value) => {
    const updatedMembers = [...members];
    updatedMembers[index] = value;
    setMembers(updatedMembers);
  };

  const handleRegisterTeam = async (e) => {
    e.preventDefault();

    const selectedMembers = members
      .map((name) => name.trim())
      .filter(Boolean);

    try {
      setLoading(true);

      const response = await API.post("/api/teams", {
        teamName: teamName.trim(),
        teamLead: teamLead.trim(),
        members: selectedMembers,
      });

      if (response.data.success) {
        alert("Team Registered! Team ID: " + response.data.team.teamId);
        navigate("/project");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF6F8] p-6 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">

        <h1 className="text-xl font-bold text-[#29242A]">
          Team Registration
        </h1>

        <form
          onSubmit={handleRegisterTeam}
          className="bg-white p-6 rounded-2xl shadow space-y-4"
        >
          <h2 className="text-lg font-semibold text-[#60434F]">
            Register New Team
          </h2>

          <div>
            <label className="block text-sm font-medium mb-2">
              Team Name
            </label>

            <input
              type="text"
              placeholder="Enter Team Name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              required
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Team Lead Name
            </label>

            <input
              type="text"
              placeholder="Enter Team Lead Name"
              value={teamLead}
              onChange={(e) => setTeamLead(e.target.value)}
              required
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">
              Team Members
            </label>

            {members.map((member, index) => (
              <div key={index} className="mb-3">
                <label className="block text-sm mb-1">
                  {index + 1}) Team Member Name
                </label>

                <input
                  type="text"
                  placeholder={`Enter Team Member ${index + 1} Name`}
                  value={member}
                  onChange={(e) =>
                    handleMemberChange(index, e.target.value)
                  }
                  className="w-full border p-3 rounded-lg"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#60434F] hover:bg-[#29242A] disabled:opacity-50 text-white px-6 py-3 rounded-lg"
          >
            {loading ? "Registering..." : "Register Team"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default TeamRegister;
