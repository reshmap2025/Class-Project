
import { useState, useEffect } from "react";
import API from "../../components/api";

function TaskManagement() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [project, setProject] = useState("");
  const [team, setTeam] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("Pending");

  const [loading, setLoading] = useState(false);

  // Temporary frontend-only task responses
  const [taskResponses, setTaskResponses] = useState({});

  useEffect(() => {
    fetchProjects();
    fetchTasks();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await API.get("/api/projects");
      setProjects(response.data.projects || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load projects");
    }
  };

  const fetchTasks = async () => {
    try {
      const response = await API.get("/api/tasks");
      setTasks(response.data.tasks || []);
    } catch (error) {
      setTasks([]);
    }
  };

  // Temporary Accept
  const handleAccept = (taskId) => {
    setTaskResponses((previous) => ({
      ...previous,
      [taskId]: "Accepted",
    }));
  };

  // Temporary Reject
  const handleReject = (taskId) => {
    setTaskResponses((previous) => ({
      ...previous,
      [taskId]: "Rejected",
    }));
  };

  // Selected project
  const selectedProject = projects.find(
    (item) => item._id === project
  );

  // Project-la already assigned team
  const selectedTeam = selectedProject?.team || null;

  // Team lead + members only
  const availableMembers = selectedTeam
    ? [
        selectedTeam.teamLead,
        ...(selectedTeam.members || []),
      ].filter(
        (name, index, array) =>
          name &&
          array.findIndex(
            (item) =>
              item?.trim().toLowerCase() === name?.trim().toLowerCase()
          ) === index
      )
    : [];

  const handleProjectChange = (value) => {
    setProject(value);
    setTeam("");
    setAssignedTo("");

    const selected = projects.find((item) => item._id === value);

    if (selected?.team?._id) {
      setTeam(selected.team._id);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();

    if (!project || !team || !assignedTo) {
      alert("Please select project and team member");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/api/tasks", {
        project,
        team,
        assignedTo,
        title,
        description,
        deadline,
        status,
      });

      if (response.data.success) {
        alert(
          "Task assigned successfully! Task ID: " +
          response.data.task.taskId
        );

        setProject("");
        setTeam("");
        setAssignedTo("");
        setTitle("");
        setDescription("");
        setDeadline("");
        setStatus("Pending");

        fetchTasks();
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      const response = await API.delete(`/api/tasks/${taskId}`);

      if (response.data.success) {
        setTasks((previousTasks) =>
          previousTasks.filter((task) => task.taskId !== taskId)
        );

        // Remove temporary response for deleted task
        setTaskResponses((previous) => {
          const updated = { ...previous };
          delete updated[taskId];
          return updated;
        });

        alert("Task deleted successfully");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF6F8] p-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">

        <div>
          <h1 className="text-2xl font-bold text-[#29242A]">
            Task Management
          </h1>

          <p className="text-sm text-[#60434F] mt-1">
            Create and assign tasks to team members.
          </p>
        </div>

        <form
          onSubmit={handleCreateTask}
          className="bg-white p-6 rounded-2xl shadow space-y-4"
        >
          <h2 className="text-lg font-semibold text-[#60434F]">
            Assign New Task
          </h2>

          {/* PROJECT */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Select Project
            </label>

            <select
              value={project}
              onChange={(e) => handleProjectChange(e.target.value)}
              required
              className="w-full border p-3 rounded-lg"
            >
              <option value="">Choose Project</option>

              {projects.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.projectName}
                </option>
              ))}
            </select>
          </div>

          {/* AUTOMATICALLY LINKED TEAM */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Assigned Team
            </label>

            <input
              type="text"
              value={selectedTeam?.teamName || ""}
              placeholder="Select a project first"
              readOnly
              className="w-full border p-3 rounded-lg bg-gray-100"
            />

            {project && !selectedTeam && (
              <p className="text-sm text-red-600 mt-2">
                No team is assigned to this project.
              </p>
            )}
          </div>

          {/* TEAM MEMBERS */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Assign To
            </label>

            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              required
              disabled={!selectedTeam || availableMembers.length === 0}
              className="w-full border p-3 rounded-lg disabled:bg-gray-100"
            >
              <option value="">Choose Team Member</option>

              {availableMembers.map((name, index) => (
                <option key={index} value={name}>
                  {name}
                  {name === selectedTeam?.teamLead ? " (Team Lead)" : ""}
                </option>
              ))}
            </select>

            {selectedTeam && availableMembers.length === 0 && (
              <p className="text-sm text-red-600 mt-2">
                No team members available.
              </p>
            )}
          </div>

          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows="4"
            className="w-full border p-3 rounded-lg"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Deadline
              </label>

              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
                className="w-full border p-3 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Task Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border p-3 rounded-lg"
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={
              loading ||
              !selectedTeam ||
              availableMembers.length === 0
            }
            className="bg-[#60434F] hover:bg-[#29242A] disabled:opacity-50 text-white px-6 py-3 rounded-lg"
          >
            {loading ? "Assigning..." : "Assign Task"}
          </button>

          {projects.length === 0 && (
            <p className="text-sm text-red-600">
              No projects available. Create a project first.
            </p>
          )}
        </form>

        {/* TASK LIST */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold text-[#60434F] mb-4">
            Task List
          </h2>

          {tasks.length === 0 ? (
            <p className="text-sm text-gray-500">
              No tasks available.
            </p>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => {
                const currentStatus =
                  taskResponses[task.taskId] || task.status;

                return (
                  <div
                    key={task._id}
                    className="border border-[#F4C9D5] rounded-xl p-4"
                  >
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="font-semibold text-[#60434F]">
                        {task.title}
                      </h3>

                      <span className="text-xs text-gray-500">
                        {task.taskId}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 mt-2">
                      {task.description}
                    </p>

                    <p className="text-sm text-gray-600 mt-2">
                      Project: {task.project?.projectName || "N/A"}
                    </p>

                    <p className="text-sm text-gray-600">
                      Team: {task.team?.teamName || "N/A"}
                    </p>

                    <p className="text-sm text-gray-600">
                      Assigned To: {task.assignedTo || "N/A"}
                    </p>

                    <p className="text-sm text-gray-600">
                      Deadline: {task.deadline
                        ? new Date(task.deadline).toLocaleDateString()
                        : "N/A"}
                    </p>

                    <p className="text-sm text-gray-600 mt-2">
                      Status:{" "}
                      <span
                        className={`font-semibold ${
                          currentStatus === "Accepted"
                            ? "text-green-600"
                            : currentStatus === "Rejected"
                            ? "text-red-600"
                            : "text-amber-600"
                        }`}
                      >
                        {currentStatus}
                      </span>
                    </p>

                    <div className="flex flex-wrap gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() => handleAccept(task.taskId)}
                        disabled={
                          currentStatus === "Accepted" ||
                          currentStatus === "Rejected"
                        }
                        className="bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-xs"
                      >
                        Accept
                      </button>

                      <button
                        type="button"
                        onClick={() => handleReject(task.taskId)}
                        disabled={
                          currentStatus === "Accepted" ||
                          currentStatus === "Rejected"
                        }
                        className="bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-xs"
                      >
                        Reject
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteTask(task.taskId)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-xs"
                      >
                        Delete Task
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default TaskManagement;
