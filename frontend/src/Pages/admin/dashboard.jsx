import React from "react";
import API from "../../components/formschema/api";

function AdminDashboard() {
  const [userdata, setUserdata] = React.useState([]);
  const [errorMessage, setErrorMessage] = React.useState("");

  const getdata = async () => {
    try {
      setErrorMessage("");

      const response = await API.get("/api/users/getUsers");

      if (response.data.success === true) {
        setUserdata(response.data.users);
      } else {
        setErrorMessage(response.data.message || "Could not get users");
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Could not connect to the backend"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f0ff] p-5">
      <div className="mx-auto w-full max-w-5xl rounded-xl bg-white p-6 shadow-md">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">
            User Details
          </h2>

          <button
            onClick={getdata}
            className="rounded-lg bg-[#4f35e8] px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#4028ce]"
          >
            Get Users
          </button>
        </div>

        {errorMessage && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-700">
            {errorMessage}
          </p>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-[#4f35e8] text-white">
              <tr>
                <th className="rounded-tl-lg p-4">S.NO</th>
                <th className="p-4">User ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="rounded-tr-lg p-4">Age</th>
              </tr>
            </thead>

            <tbody>
              {userdata.map((user, index) => (
                <tr
                  key={user._id}
                  className="border-b border-gray-200 hover:bg-purple-50"
                >
                  <td className="p-4 text-gray-700">{index + 1}</td>
                  <td className="p-4 text-gray-600">{user._id}</td>
                  <td className="p-4 font-semibold text-gray-800">
                    {user.name}
                  </td>
                  <td className="p-4 text-gray-700">{user.email}</td>
                  <td className="p-4 text-gray-700">{user.age}</td>
                </tr>
              ))}

              {userdata.length === 0 && !errorMessage && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500">
                    Click “Get Users” to display users.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-lg font-semibold text-gray-800">
          Total Users: {userdata.length}
        </h3>
      </div>
    </div>
  );
}

export default AdminDashboard;