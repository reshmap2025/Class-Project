import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerSchema } from "../components/formschema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function Register() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(registerSchema)
    });

    const onSubmit1 = async (data) => {
        console.log("Register Data:", data);

        try {
            const response = await API.post("/api/auth/register", data);

            console.log("Server Response:", response.data);

            if (response.data.success === true) {
                alert("Registration successful!");
                navigate("/");
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log(
                "Registration Error:",
                error.response?.data || error.message
            );

            console.log("Status:", error.response?.status);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 flex justify-center items-center p-4">

            <form
                onSubmit={handleSubmit(onSubmit1)}
                className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-2"
            >

                <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
                    REGISTER
                </h1>

                <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("name")}
                    className="w-full border border-gray-300 p-3 rounded-lg mb-2"
                />

                <p className="text-red-500 text-sm">
                    {errors.name?.message}
                </p>

                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                    className="w-full border border-gray-300 p-3 rounded-lg mb-2"
                />

                <p className="text-red-500 text-sm">
                    {errors.email?.message}
                </p>

                <input
                    type="password"
                    placeholder="Enter your password"
                    {...register("password")}
                    className="w-full border border-gray-300 p-3 rounded-lg mb-2"
                />

                <p className="text-red-500 text-sm">
                    {errors.password?.message}
                </p>

                <input
                    type="number"
                    placeholder="Enter your age"
                    {...register("age", { valueAsNumber: true })}
                    className="w-full border border-gray-300 p-3 rounded-lg mb-2"
                />

                <p className="text-red-500 text-sm">
                    {errors.age?.message}
                </p>

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-md mt-3"
                >
                    Register
                </button>

            </form>
        </div>
    );
}

export default Register;