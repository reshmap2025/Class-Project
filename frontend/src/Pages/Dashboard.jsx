
import React, { useState } from "react";
import API from "../components/formschema/api.js";

function Dashboard() {

    const [userdata, setUserdata] = useState([]);

    const getdata = () => {

        API.get("/api/users/getusers")
            .then((response) => {

                console.log(response.data);

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                }

            })
            .catch((error) => {
                console.log("API Error:", error.response?.data || error.message);
            });

    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <div className="bg-white p-8 rounded-xl shadow-md">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold text-gray-800">
                        User Details
                    </h2>

                    <button
                        onClick={getdata}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700"
                    >
                        Get Users
                    </button>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-left">

                        <thead>
                            <tr className="bg-indigo-600 text-white">

                                <th className="p-4">S.NO</th>
                                <th className="p-4">User ID</th>
                                <th className="p-4">Username</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Age</th>

                            </tr>
                        </thead>

                        <tbody>

                            {userdata.map((user, index) => (

                                <tr key={user._id} className="border-b hover:bg-gray-50">

                                    <td className="p-4">{index + 1}</td>

                                    <td className="p-4">{user._id}</td>

                                    <td className="p-4 font-semibold">
                                        {user.username || user.name}
                                    </td>

                                    <td className="p-4">{user.email}</td>

                                    <td className="p-4">{user.age || "-"}</td>

                                </tr>

                            ))}

                            {userdata.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center p-6 text-gray-500">
                                        No users found. Click Get Users.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-700">
                    Total Users: {userdata.length}
                </h3>

            </div>

        </div>
    );
}

export default Dashboard;
