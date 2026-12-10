import { useEffect, useState } from "react";
import API from "../../components/api";

function UserDashboard() {

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTasks = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/tasks/my-tasks", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setTasks(response.data.data);
            }

        } catch (error) {
            console.log(error);

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Unable to connect to the server");
            }

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const pending = tasks.filter(task => task.status === "pending").length;

    const ongoing = tasks.filter(task => task.status === "ongoing").length;

    const completed = tasks.filter(task => task.status === "completed").length;

    const recentTasks = [...tasks].slice(0, 5);

    return (
        <div className="space-y-6">

            <div className="bg-white rounded-xl shadow-md p-6">
                <h1 className="text-3xl font-bold text-fuchsia-800">
                    User Dashboard
                </h1>

                <p className="text-gray-600 mt-2">
                    Welcome to your dashboard!
                </p>
            </div>

            {/* Task Statistics */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
                    <h2 className="text-gray-500 font-medium">Pending Tasks</h2>
                    <p className="text-3xl font-bold mt-2">{pending}</p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
                    <h2 className="text-gray-500 font-medium">Ongoing Tasks</h2>
                    <p className="text-3xl font-bold mt-2">{ongoing}</p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
                    <h2 className="text-gray-500 font-medium">Completed Tasks</h2>
                    <p className="text-3xl font-bold mt-2">{completed}</p>
                </div>

            </div>

            {/* Recent Tasks */}

            <div className="bg-white rounded-xl shadow-md p-6">

                <h2 className="text-xl font-bold text-fuchsia-800 mb-4">
                    Recent Tasks
                </h2>

                {loading ? (
                    <p className="text-gray-500">Loading tasks...</p>
                ) : recentTasks.length === 0 ? (
                    <p className="text-gray-500">You haven't created any tasks yet.</p>
                ) : (

                    <div className="space-y-4">

                        {recentTasks.map(task => (

                            <div key={task._id} className="flex justify-between items-center border-b pb-3">

                                <div>
                                    <h3 className="font-semibold text-gray-800">
                                        {task.title}
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        Due: {new Date(task.dueDate).toLocaleDateString()}
                                    </p>
                                </div>

                                <span className="text-sm font-medium capitalize">
                                    {task.status}
                                </span>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default UserDashboard;
