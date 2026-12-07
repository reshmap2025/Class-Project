import { useState } from "react";
import API from "../../components/api";

function Userdetails() {

    const [userdata, setUserdata] = useState([]);

    const getdata = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/user/getusers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success === true) {
                setUserdata(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data);
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen p-6">

            <div className="bg-white rounded-lg shadow-lg p-5">

                <div className="flex justify-between items-center mb-5">
                    <h1 className="text-xl font-bold">
                        User Details
                    </h1>

                    <button
                        onClick={getdata}
                        className="bg-purple-600 text-white px-5 py-2 rounded-lg"
                    >
                        Get Users
                    </button>
                </div>

                <table className="w-full text-left">

                    <thead className="bg-purple-600 text-white">
                        <tr>
                            <th className="p-3">S.NO</th>
                            <th className="p-3">User ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Age</th>
                        </tr>
                    </thead>

                    <tbody>
                        {userdata.map((user, index) => (
                            <tr key={user._id} className="border-b">

                                <td className="p-3">{index + 1}</td>
                                <td className="p-3">{user._id}</td>
                                <td className="p-3">{user.name}</td>
                                <td className="p-3">{user.email}</td>
                                <td className="p-3">{user.age}</td>

                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Userdetails;