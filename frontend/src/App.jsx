
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Project from "./Pages/project";
import Tasks from "./Pages/task";
import Login from "./Pages/login";
import Register from "./Pages/register";
import Calender from "./Pages/Calender";
import Clients from "./Pages/Client";
import Dashboard from "./Pages/Dashboard";
import Settings from "./Pages/Settings";
import Team from "./Pages/Team";


import Adminlayout from "./Pages/admin/adminlayout";
import AdminDashboard from "./Pages/admin/dashboard";
import AdminSettings from "./Pages/admin/settings";
import Userdetails from "./Pages/admin/userdetails";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Login and Register */}
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* User Routes */}
                <Route path="/project" element={<Project />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/calender" element={<Calender />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/team" element={<Team />} />

                {/* Admin Routes */}
                <Route path="/admin" element={<Adminlayout />}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="settings" element={<AdminSettings />} />
                    <Route path="userdetails" element={<Userdetails />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;
