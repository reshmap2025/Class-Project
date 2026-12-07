import { useEffect, useState } from "react";
import API from "../../components/formschema/api";

function AdminDashboard() {
    const [userdata, setUserdata] = useState(null);

    useEffect(() => {
        const getdata = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/user/mydetails", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success) {
                    setUserdata(response.data.data);
                }
            } catch (error) {
                console.log("Error:", error.response?.data || error.message);
            }
        };

        getdata();
    }, []);

    return (
        <div>
            <h1>Admin Dashboard</h1>
            <h3>Admin Details</h3>

            {userdata ? (
                <table border="1" cellPadding="10" cellSpacing="0">
                    <thead>
                        <tr>
                            <th>S.NO</th>
                            <th>User ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>{userdata._id}</td>
                            <td>{userdata.name}</td>
                            <td>{userdata.email}</td>
                            <td>{userdata.age}</td>
                            <td>{userdata.role}</td>
                        </tr>
                    </tbody>
                </table>
            ) : (
                <p>Loading admin details...</p>
            )}
        </div>
    );
}

export default AdminDashboard;