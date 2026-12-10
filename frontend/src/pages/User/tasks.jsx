
import { useEffect, useState } from "react";
import API from "../../components/api";

function UserTasks() {

    // Store all tasks
    const [tasks, setTasks] = useState([]);

    // Loading state
    const [loading, setLoading] = useState(true);

    // Form data
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        dueDate: "",
        status: "pending"
    });

    // Store the ID of the task being edited
    const [editingId, setEditingId] = useState(null);

    // Filter tasks
    const [filter, setFilter] = useState("all");


    // Get tasks from backend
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

            alert(
                error.response?.data?.message ||
                "Unable to fetch tasks"
            );

        } finally {
            setLoading(false);
        }
    };


    // Run fetchTasks when the page loads
    useEffect(() => {
        fetchTasks();
    }, []);


    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };


    // Create or update a task
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            let response;

            if (editingId) {

                // Update existing task
                response = await API.patch(
                    `/tasks/${editingId}`,
                    formData,
                    config
                );

            } else {

                // Create new task
                response = await API.post(
                    "/tasks/create",
                    formData,
                    config
                );
            }

            if (response.data.success) {

                alert(response.data.message);

                // Clear form
                setFormData({
                    title: "",
                    description: "",
                    dueDate: "",
                    status: "pending"
                });

                // Exit edit mode
                setEditingId(null);

                // Refresh task list
                fetchTasks();
            }

        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to save task"
            );
        }
    };


    // Load task details into the form for editing
    const handleEdit = (task) => {

        setFormData({
            title: task.title,
            description: task.description || "",
            dueDate: task.dueDate
                ? new Date(task.dueDate).toISOString().split("T")[0]
                : "",
            status: task.status
        });

        setEditingId(task._id);
    };


    // Delete a task
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            const response = await API.delete(`/tasks/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                alert(response.data.message);
                fetchTasks();
            }

        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to delete task"
            );
        }
    };


    // Cancel editing
    const handleCancel = () => {

        setFormData({
            title: "",
            description: "",
            dueDate: "",
            status: "pending"
        });

        setEditingId(null);
    };


    // Filter tasks based on selected status
    const filteredTasks = tasks.filter(task => {

        if (filter === "all") {
            return true;
        }

        return task.status === filter;
    });


    return (

        <div className="space-y-6">

            {/* Page heading */}
            <div className="bg-white rounded-xl shadow-md p-6">

                <h1 className="text-3xl font-bold text-fuchsia-800">
                    My Tasks
                </h1>

                <p className="text-gray-600 mt-2">
                    Create, view and manage your tasks here.
                </p>

            </div>


            {/* Task form */}
            <div className="bg-white rounded-xl shadow-md p-6">

                <h2 className="text-xl font-bold text-fuchsia-800 mb-5">
                    {editingId ? "Edit Task" : "Create New Task"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block font-medium mb-1">
                            Task Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                            className="w-full border rounded-lg p-3"
                        />
                    </div>


                    <div>
                        <label className="block font-medium mb-1">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter task description"
                            rows="3"
                            className="w-full border rounded-lg p-3"
                        />
                    </div>


                    <div>
                        <label className="block font-medium mb-1">
                            Due Date
                        </label>

                        <input
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-lg p-3"
                        />
                    </div>


                    {editingId && (

                        <div>
                            <label className="block font-medium mb-1">
                                Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            >
                                <option value="pending">Pending</option>
                                <option value="ongoing">Ongoing</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                    )}


                    <div className="flex gap-3">

                        <button
                            type="submit"
                            className="bg-fuchsia-700 text-white px-6 py-3 rounded-lg hover:bg-fuchsia-800"
                        >
                            {editingId ? "Update Task" : "Create Task"}
                        </button>


                        {editingId && (

                            <button
                                type="button"
                                onClick={handleCancel}
                                className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600"
                            >
                                Cancel
                            </button>

                        )}

                    </div>

                </form>

            </div>


            {/* Task list */}
            <div className="bg-white rounded-xl shadow-md p-6">

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-5">

                    <h2 className="text-xl font-bold text-fuchsia-800">
                        My Task List
                    </h2>


                    {/* Filter */}
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="border rounded-lg p-2"
                    >
                        <option value="all">All Tasks</option>
                        <option value="pending">Pending</option>
                        <option value="ongoing">Ongoing</option>
                        <option value="completed">Completed</option>
                    </select>

                </div>


                {loading ? (

                    <p className="text-gray-500">
                        Loading tasks...
                    </p>

                ) : filteredTasks.length === 0 ? (

                    <p className="text-gray-500">
                        No tasks found.
                    </p>

                ) : (

                    <div className="space-y-4">

                        {filteredTasks.map(task => (

                            <div
                                key={task._id}
                                className="border rounded-xl p-4 flex flex-col md:flex-row md:justify-between gap-4"
                            >

                                <div>

                                    <h3 className="text-lg font-semibold text-gray-800">
                                        {task.title}
                                    </h3>

                                    <p className="text-gray-600 mt-1">
                                        {task.description}
                                    </p>

                                    <p className="text-sm text-gray-500 mt-2">
                                        Due: {new Date(task.dueDate).toLocaleDateString()}
                                    </p>

                                    <span className="inline-block mt-2 px-3 py-1 rounded-full bg-fuchsia-100 text-fuchsia-800 text-sm capitalize">
                                        {task.status}
                                    </span>

                                </div>


                                <div className="flex gap-2 items-start">

                                    <button
                                        onClick={() => handleEdit(task)}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                                    >
                                        Edit
                                    </button>


                                    <button
                                        onClick={() => handleDelete(task._id)}
                                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );
}

export default UserTasks;

