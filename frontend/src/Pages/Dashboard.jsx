
import React from "react";
import API from "../components/formschema/api";

function Dashboard() {

    const checkpoint = async () => {
        try {
            const response = await API.get("/api/get");
            console.log(response.data);
        } catch (error) {
            console.log("API Error:", error);
        }
    };

    return (
        <div>
            <h1>Dashboard</h1>
            <button onClick={checkpoint}>
                Get API Data
            </button>
        </div>
    );
}

export default Dashboard;
