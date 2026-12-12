
import { useState, useEffect } from "react";
import API from "../components/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [teams, setTeams] = useState([]);
  const [users, setUsers] = useState([]);

  const [selectedProject, setSelectedProject] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("Pending");

  // Frontend-only Accept / Reject status
  const [localStatuses, setLocalStatuses] = useState({});

  const [loading, setLoading] = useState(false);

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const response = await API.get("/api/tasks");

      if (response.data.success) {
        setTasks(
          response.data.tasks || response.data.data || []
        );
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  // Fetch Projects
  const fetchProjects = async () => {
    try {
      const response = await API.get("/api/projects");
      setProjects(response.data.projects || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load projects");
    }
  };

  // Fetch Teams
  const fetchTeams = async () => {
    try {
      const response = await API.get("/api/teams");

      if (response.data.success) {
        setTeams(response.data.teams || []);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load teams");
    }
  };

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const response = await API.get("/api/user/getusers");
      setUsers(response.data.data || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load users");
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchProjects();
    fetchTeams();
    fetchUsers();
  }, []);

  // Teams belonging to selected project
  const filteredTeams = teams.filter((team) => {
    const projectId =
      typeof team.project === "object"
        ? team.project?._id
        : team.project;

    return projectId === selectedProject;
  });

  // Members belonging to selected team
  const selectedTeamData = teams.find(
    (team) => team.teamId === selectedTeam
  );

  const teamMembers = selectedTeamData
    ? [
        ...(selectedTeamData.members || []),
        ...(selectedTeamData.teamLead
          ? [selectedTeamData.teamLead]
          : []),
      ].filter(
        (member, index, self) =>
          member &&
          self.findIndex((m) => m._id === member._id) === index
      )
    : [];

  // Assign New Task
  const handleAssignTask = async (e) => {
    e.preventDefault();

    if (!selectedProject || !selectedTeam || !assignedTo) {
      alert("Please select project, team and team member");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/api/tasks", {
        project: selectedProject,
        team: selectedTeam,
        assignedTo,
        title,
        description,
        deadline,
        status,
      });

      if (response.data.success) {
        alert("Task assigned successfully");

        setSelectedProject("");
        setSelectedTeam("");
        setAssignedTo("");
        setTitle("");
        setDescription("");
        setDeadline("");
        setStatus("Pending");

        await fetchTasks();
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  // Accept Task - Frontend only
  const handleAccept = (taskId) => {
    setLocalStatuses((previous) => ({
      ...previous,
      [taskId]: "Accepted",
    }));
  };

  // Reject Task - Frontend only
  const handleReject = (taskId) => {
    setLocalStatuses((previous) => ({
      ...previous,
      [taskId]: "Rejected",
    }));
  };

  // Delete Task
  const handleDeleteTask = async (taskId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      const response = await API.delete(`/api/tasks/${taskId}`);

      if (response.data.success) {
        setTasks((previous) =>
          previous.filter(
            (task) => (task._id || task.taskId) !== taskId
          )
        );

        alert("Task deleted successfully");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  // Get displayed task status
  const getTaskStatus = (task) => {
    const taskId = task._id || task.taskId;

    return localStatuses[taskId] || task.status || "Pending";
  };

  const getStatusStyle = (currentStatus) => {
    if (currentStatus === "Accepted") {
      return "bg-green-100 text-green-700";
    }

    if (currentStatus === "Rejected") {
      return "bg-red-100 text-red-700";
    }

    if (currentStatus === "Completed") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="min-h-screen bg-[#FFF6F8] p-6 font-sans">
      <div className="max-w-5xl mx-auto">

        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#29242A]">
            Task Management
          </h1>

          <p className="text-sm text-gray-600">
            Create and assign tasks to team members.
          </p>
        </div>

        {/* Assign New Task */}
        <form
          onSubmit={handleAssignTask}
          className="bg-white p-6 rounded-2xl shadow border border-[#F4C9D5] space-y-4"
        >
          <h2 className="text-lg font-semibold text-[#60434F]">
            Assign New Task
          </h2>

          {/* Select Project */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Select Project
            </label>

            <select
              value={selectedProject}
              onChange={(e) => {
                setSelectedProject(e.target.value);
                setSelectedTeam("");
                setAssignedTo("");
              }}
              required
              className="w-full border p-3 rounded-lg text-sm"
            >
              <option value="">Choose Project</option>

              {projects.map((project) => (
                <option key={project._id} value={project._id}>
                  {project.projectName}
                </option>
              ))}
            </select>
          </div>

          {/* Assigned Team */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Assigned Team
            </label>

            <select
              value={selectedTeam}
              onChange={(e) => {
                setSelectedTeam(e.target.value);
                setAssignedTo("");
              }}
              disabled={!selectedProject}
              required
              className="w-full border p-3 rounded-lg text-sm disabled:bg-gray-100"
            >
              <option value="">
                {selectedProject
                  ? "Choose Team"
                  : "Select a project first"}
              </option>

              {filteredTeams.map((team) => (
                <option key={team.teamId} value={team.teamId}>
                  {team.teamName}
                </option>
              ))}
            </select>
          </div>

          {/* Assign To */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Assign To
            </label>

            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              disabled={!selectedTeam}
              required
              className="w-full border p-3 rounded-lg text-sm disabled:bg-gray-100"
            >
              <option value="">Choose Team Member</option>

              {teamMembers.map((member) => (
                <option key={member._id} value={member._id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          {/* Task Title */}
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border p-3 rounded-lg text-sm"
          />

          {/* Description */}
          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows="4"
            className="w-full border p-3 rounded-lg text-sm"
          />

          {/* Deadline and Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-2">
                Deadline
              </label>

              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
                className="w-full border p-3 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Task Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border p-3 rounded-lg text-sm"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#60434F] hover:bg-[#29242A] disabled:opacity-50 text-white px-5 py-2 rounded-lg text-sm"
          >
            {loading ? "Assigning..." : "Assign Task"}
          </button>
        </form>

        {/* Task List */}
        <div className="bg-white p-6 rounded-2xl shadow border border-[#F4C9D5] mt-6">

          <h2 className="text-lg font-semibold text-[#60434F] mb-4">
            Task List ({tasks.length})
          </h2>

          <div className="space-y-4">

            {tasks.length === 0 ? (
              <div className="text-center text-gray-500 p-6">
                No tasks assigned yet.
              </div>
            ) : (
              tasks.map((task) => {
                const taskId = task._id || task.taskId;
                const currentStatus = getTaskStatus(task);

                const projectName =
                  task.project?.projectName ||
                  projects.find(
                    (p) => p._id === task.project
                  )?.projectName ||
                  "Not available";

                const teamName =
                  task.team?.teamName ||
                  task.assignedTeam?.teamName ||
                  teams.find(
                    (t) => t.teamId === task.team
                  )?.teamName ||
                  task.teamName ||
                  "Not available";

                const memberName =
                  task.assignedTo?.name ||
                  users.find(
                    (u) => u._id === task.assignedTo
                  )?.name ||
                  "Not available";

                return (
                  <div
                    key={taskId}
                    className="border border-[#F4C9D5] rounded-xl p-4"
                  >
                    {/* Task Heading */}
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-semibold text-[#60434F]">
                        {task.title}
                      </h3>

                      <span className="text-xs text-gray-500">
                        {task.taskId || taskId}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 mt-2">
                      {task.description}
                    </p>

                    {/* Task Details */}
                    <div className="text-sm text-gray-700 mt-3 space-y-1">

                      <p>
                        <b>Project:</b> {projectName}
                      </p>

                      <p>
                        <b>Team:</b> {teamName}
                      </p>

                      <p>
                        <b>Assigned To:</b> {memberName}
                      </p>

                      <p>
                        <b>Deadline:</b>{" "}
                        {task.deadline
                          ? new Date(task.deadline).toLocaleDateString("en-GB")
                          : "Not available"}
                      </p>

                      <p className="flex items-center gap-2">
                        <b>Status:</b>

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(currentStatus)}`}
                        >
                          {currentStatus}
                        </span>
                      </p>
                    </div>

                    {/* Accept / Reject */}
                    <div className="flex flex-wrap gap-2 mt-4">

                      {currentStatus === "Pending" ||
                      currentStatus === "In Progress" ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleAccept(taskId)}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
                          >
                            Accept
                          </button>

                          <button
                            type="button"
                            onClick={() => handleReject(taskId)}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span
                          className={`px-4 py-2 rounded-lg text-sm font-semibold ${getStatusStyle(currentStatus)}`}
                        >
                          {currentStatus}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDeleteTask(taskId)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                      >
                        Delete Task
                      </button>

                    </div>
                  </div>
                );
              })
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Tasks;
