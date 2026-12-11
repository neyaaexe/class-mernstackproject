
import { useState, useEffect } from "react";
import API from "../../components/api";

function AdminUserDetails() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch all registered users
    const displayUsers = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/users/getUsers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setUsers(response.data.data);
            }
        }
        catch (error) {
            console.log(error);

            if (error.response) {
                alert(error.response.data.message);
            }
            else if (error.request) {
                alert("Server is not responding. Check your backend.");
            }
            else {
                alert(error.message);
            }
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        displayUsers();
    }, []);

    // Format account creation date
    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-6">

            <h1 className="text-3xl font-bold text-fuchsia-800 mb-2">
                User Details
            </h1>

            <p className="text-gray-600 mb-6">
                View registered users and their profile information.
            </p>

            {/* Total users */}
            {!loading && (
                <div className="bg-fuchsia-50 border border-fuchsia-200 rounded-lg p-4 mb-6">
                    <p className="text-gray-600 text-sm">
                        Total Registered Users
                    </p>

                    <h2 className="text-2xl font-bold text-fuchsia-800">
                        {users.length}
                    </h2>
                </div>
            )}

            {loading ? (

                <p className="text-gray-500">
                    Loading users...
                </p>

            ) : users.length === 0 ? (

                <p className="text-gray-500">
                    No users found.
                </p>

            ) : (

                <div className="overflow-x-auto">

                    <table className="min-w-full border-collapse border border-gray-300">

                        <thead className="bg-fuchsia-100">
                            <tr>
                                <th className="border border-gray-300 px-4 py-3">
                                    Profile
                                </th>

                                <th className="border border-gray-300 px-4 py-3">
                                    Name
                                </th>

                                <th className="border border-gray-300 px-4 py-3">
                                    Email
                                </th>

                                <th className="border border-gray-300 px-4 py-3">
                                    Age
                                </th>

                                <th className="border border-gray-300 px-4 py-3">
                                    Role
                                </th>

                                <th className="border border-gray-300 px-4 py-3">
                                    Joined Date
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (

                                <tr
                                    key={user._id}
                                    className="text-center hover:bg-fuchsia-50"
                                >

                                    {/* Profile picture */}
                                    <td className="border border-gray-300 px-4 py-3">

                                        {user.profilePhoto ? (

                                            <img
                                                src={user.profilePhoto}
                                                alt={user.name}
                                                className="w-12 h-12 rounded-full object-cover mx-auto border-2 border-fuchsia-200"
                                            />

                                        ) : (

                                            <div className="w-12 h-12 rounded-full bg-fuchsia-200 text-fuchsia-800 flex items-center justify-center font-bold text-lg mx-auto">
                                                {user.name
                                                    ? user.name.charAt(0).toUpperCase()
                                                    : "U"}
                                            </div>

                                        )}

                                    </td>

                                    {/* Name */}
                                    <td className="border border-gray-300 px-4 py-3 font-medium">
                                        {user.name}
                                    </td>

                                    {/* Email */}
                                    <td className="border border-gray-300 px-4 py-3">
                                        {user.email}
                                    </td>

                                    {/* Age */}
                                    <td className="border border-gray-300 px-4 py-3">
                                        {user.age ?? "Not provided"}
                                    </td>

                                    {/* Role */}
                                    <td className="border border-gray-300 px-4 py-3">

                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            user.role === "admin"
                                                ? "bg-purple-100 text-purple-700"
                                                : "bg-green-100 text-green-700"
                                        }`}>
                                            {user.role}
                                        </span>

                                    </td>

                                    {/* Account creation date */}
                                    <td className="border border-gray-300 px-4 py-3">
                                        {formatDate(user.createdAt)}
                                    </td>

                                </tr>

                            ))}
                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

export default AdminUserDetails;
