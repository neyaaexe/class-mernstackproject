
import { useState, useEffect } from "react";
import API from "../../components/api";

function AdminUserDetails()
{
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

            if(response.data.success)
            {
                setUsers(response.data.data);
            }
        }
        catch(error)
        {
            console.log(error);

            if(error.response)
            {
                alert(error.response.data.message);
            }
            else if(error.request)
            {
                alert("Server is not responding. Check your backend.");
            }
            else
            {
                alert(error.message);
            }
        }
        finally
        {
            setLoading(false);
        }
    };

    // Fetch users when page loads
    useEffect(() => {
        displayUsers();
    }, []);

    return(
        <div className="bg-white rounded-xl shadow-md p-6">

            <h1 className="text-3xl font-bold text-fuchsia-800 mb-2">
                User Details
            </h1>

            <p className="text-gray-600 mb-6">
                View all registered users in the application.
            </p>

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
                                <th className="border border-gray-300 px-4 py-3">Name</th>
                                <th className="border border-gray-300 px-4 py-3">Email</th>
                                <th className="border border-gray-300 px-4 py-3">Age</th>
                                <th className="border border-gray-300 px-4 py-3">Role</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (

                                <tr key={user._id} className="text-center hover:bg-fuchsia-50">

                                    <td className="border border-gray-300 px-4 py-3">
                                        {user.name}
                                    </td>

                                    <td className="border border-gray-300 px-4 py-3">
                                        {user.email}
                                    </td>

                                    <td className="border border-gray-300 px-4 py-3">
                                        {user.age}
                                    </td>

                                    <td className="border border-gray-300 px-4 py-3 capitalize">
                                        {user.role}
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
