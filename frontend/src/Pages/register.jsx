
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerSchema } from "../components/formschema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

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
        try {
            const response = await API.post("/api/auth/register", data);

            if (response.data.success === true) {
                alert("Admin Registration successful!");
                navigate("/login");
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#FFF6F8] flex justify-center items-center p-4">

            <form
                onSubmit={handleSubmit(onSubmit1)}
                className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-2"
            >

                <h1 className="text-3xl font-bold text-center text-[#60434F] mb-6">
                    ADMIN REGISTER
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
                    className="w-full bg-[#60434F] text-white p-3 rounded-lg font-semibold hover:bg-[#29242A] mt-3"
                >
                    Admin Register
                </button>

            </form>
        </div>
    );
}

export default Register;
