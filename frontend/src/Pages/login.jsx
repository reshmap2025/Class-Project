
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });

    function handlechange(e) {
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }
  
    function formsubmit(e) {
        e.preventDefault();

        navigate("/dashboard", {
            state: logindata
        });
    }

    return (
        <div className="min-h-screen bg-sky-400 flex items-center justify-center">
            <form onSubmit={formsubmit} className="bg-sky-100 w-96 p-10 rounded-2xl shadow-2xl flex flex-col gap-5">

                <h1 className="text-3xl font-bold text-center text-blue-700">
                    Login
                </h1>

                <label>Username</label>
                <input
                    type="text"
                    placeholder="Enter your username"
                    required
                    name="username"
                    value={logindata.username}
                    onChange={handlechange}
                    className="w-full p-4 rounded-xl border-2"
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    required
                    name="password"
                    value={logindata.password}
                    onChange={handlechange}
                    className="w-full p-4 rounded-xl border-2"
                />

                <button type="submit" className="w-full bg-green-600 text-white p-4 rounded-full font-bold">
                    Submit
                </button>

            </form>
        </div>
    );
}

export default Login;
