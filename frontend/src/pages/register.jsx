import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerschema } from "../components/FormSchema/registerschema";
import API from "../components/api";

function Register()
{
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(registerschema)
    });

    const onSubmit = async (data) =>
    {
        console.log(data);

        try {
            const response = await API.post("/auth/register", data);

            if (response.data.success === true)
            {
                alert("Registered successfully");

                navigate("/login", {
                    state: data
                });
            }

        }
        catch(error)
        {
            console.log(error.response?.data?.message);
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return(
        <>
            <div className="min-h-screen flex items-center justify-center flex-col bg-fuchsia-600">

                <div className="flex flex-col items-center border-2 border-black rounded-xl p-10 bg-fuchsia-200 shadow-lg">

                    <div className="text-black font-serif font-bold text-xl mb-4">
                        REGISTER PAGE
                    </div>

                    <form
                        className="flex flex-col gap-3 p-2"
                        onSubmit={handleSubmit(onSubmit)}
                    >

                        {/* Username */}

                        <label>Username</label>

                        <input
                            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="text"
                            placeholder="Enter your username"
                            {...register("name")}
                        />

                        <p className="text-red-600 text-sm">
                            {errors.name?.message}
                        </p>

                        {/* Email */}

                        <label>Email</label>

                        <input
                            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="email"
                            placeholder="Enter your email"
                            {...register("email")}
                        />

                        <p className="text-red-600 text-sm">
                            {errors.email?.message}
                        </p>

                        {/* Password */}

                        <label>Password</label>

                        <input
                            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="password"
                            placeholder="Enter your password"
                            {...register("password")}
                        />

                        <p className="text-red-600 text-sm">
                            {errors.password?.message}
                        </p>

                        {/* Age */}

                        <label>Age</label>

                        <input
                            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="number"
                            placeholder="Enter your age"
                            {...register("age", { valueAsNumber: true })}
                        />

                        <p className="text-red-600 text-sm">
                            {errors.age?.message}
                        </p>

                        <button
                            className="bg-blue-800 text-amber-50 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md py-2"
                            type="submit"
                        >
                            REGISTER
                        </button>

                        <p className="text-sm text-gray-800 text-center mt-4">
                            Already registered?

                            <button
                                type="button"
                                className="text-blue-600 hover:underline ml-1 font-semibold"
                                onClick={() => navigate("/login")}
                            >
                                Login
                            </button>
                        </p>

                    </form>

                </div>

            </div>
        </>
    );
}

export default Register;
