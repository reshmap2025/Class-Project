
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./Pages/login";
import Register from "./Pages/register";
import TeamRegister from "./Pages/TeamRegister";
import ProjectManagement from "./Pages/admin/projectmanagement";
import TaskManagement from "./Pages/admin/taskmanagement";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/team" element={<TeamRegister />} />
        <Route path="/project" element={<ProjectManagement />} />
        <Route path="/task" element={<TaskManagement />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
