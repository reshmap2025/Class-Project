import { HashRouter, Routes, Route } from "react-router-dom";

import Login from "./Pages/login";
import Register from "./Pages/register";
import AdminDashboard from "./Pages/AdminDashboard";
import UserDashboard from "./Pages/UserDashboard";
import TeamRegister from "./Pages/TeamRegister";
import TeamDashboard from "./Pages/TeamDashboard";

function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/user/dashboard" element={<UserDashboard />} />
                <Route path="/team/register" element={<TeamRegister />} />
                <Route path="/team/dashboard" element={<TeamDashboard />} />
            </Routes>
        </HashRouter>
    );
}

export default App;
