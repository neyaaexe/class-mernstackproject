
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../../components/api";

// Get the logged-in user's ID from the JWT token
const getCurrentUserId = () => {
    try {
        const token = localStorage.getItem("token");

        if (!token) return null;

        const payload = token.split(".")[1];
        const base64 = payload
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        const decoded = JSON.parse(
            atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="))
        );

        return decoded.id;
    } catch (error) {
        console.log("Unable to decode user token:", error);
        return null;
    }
};

function UserTasks() {

    const location = useLocation();

    // Detect workspace type
    const isTeamWorkspace =
        location.state?.workspaceType === "team";

    const teamId = location.state?.teamId;
    const teamName = location.state?.teamName;
    const memberRole = location.state?.memberRole;

    const currentUserId = getCurrentUserId();

    // Store all tasks
    const [tasks, setTasks] = useState([]);

    // Loading state
    const [loading, setLoading] = useState(true);

    // Personal task form data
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

    // Store active team members
    const [members, setMembers] = useState([]);

    // Store selected member for assignment
    const [assignedTo, setAssignedTo] = useState("");


    // Common API configuration
    const getConfig = () => {
        const token = localStorage.getItem("token");

        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
    };


    // Fetch personal or team tasks
    const fetchTasks = async () => {
        try {
            const config = getConfig();

            let response;

            if (isTeamWorkspace) {

                response = await API.get(
                    `/team-tasks/${teamId}`,
                    config
                );

            } else {

                response = await API.get(
                    "/tasks/my-tasks",
                    config
                );
            }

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


    // Fetch active team members
    const fetchTeamMembers = async () => {
        try {
            const response = await API.get(
                `/teams/${teamId}/members`,
                getConfig()
            );

            if (response.data.success) {
                setMembers(response.data.data);
            }

        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to fetch team members"
            );
        }
    };


    // Fetch data when workspace changes
    useEffect(() => {

        setLoading(true);
        setTasks([]);
        setMembers([]);

        fetchTasks();

        if (isTeamWorkspace && memberRole === "leader") {
            fetchTeamMembers();
        }

    }, [teamId, isTeamWorkspace, memberRole]);


    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };


    // Clear task form
    const clearForm = () => {

        setFormData({
            title: "",
            description: "",
            dueDate: "",
            status: "pending"
        });

        setEditingId(null);
        setAssignedTo("");
    };


    // Create or update a task
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const config = getConfig();

            let response;

            // TEAM WORKSPACE
            if (isTeamWorkspace) {

                if (memberRole !== "leader") {
                    return;
                }

                if (!assignedTo) {
                    alert("Please select a team member");
                    return;
                }

                response = await API.post(
                    "/team-tasks/create",
                    {
                        teamId,
                        title: formData.title,
                        description: formData.description,
                        dueDate: formData.dueDate,
                        assignedTo
                    },
                    config
                );

            } else {

                // PERSONAL WORKSPACE
                if (editingId) {

                    response = await API.patch(
                        `/tasks/${editingId}`,
                        formData,
                        config
                    );

                } else {

                    response = await API.post(
                        "/tasks/create",
                        formData,
                        config
                    );
                }
            }

            if (response.data.success) {

                alert(response.data.message);

                clearForm();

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


    // Load personal task details for editing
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


    // Update assigned team task status
    const handleTeamStatusChange = async (taskId, status) => {

        try {

            const response = await API.patch(
                `/team-tasks/${taskId}/status`,
                { status },
                getConfig()
            );

            if (response.data.success) {

                alert(response.data.message);

                fetchTasks();
            }

        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to update task status"
            );
        }
    };


    // Delete personal or team task
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {

            let response;

            if (isTeamWorkspace) {

                response = await API.delete(
                    `/team-tasks/${id}`,
                    getConfig()
                );

            } else {

                response = await API.delete(
                    `/tasks/${id}`,
                    getConfig()
                );
            }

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


    // Cancel personal task editing
    const handleCancel = () => {
        clearForm();
    };


    // Filter tasks
    const filteredTasks = tasks.filter((task) => {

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
                    {isTeamWorkspace
                        ? `${teamName} - Team Tasks`
                        : "My Tasks"}
                </h1>

                <p className="text-gray-600 mt-2">
                    {isTeamWorkspace
                        ? "View and manage tasks assigned within your team."
                        : "Create, view and manage your personal tasks here."}
                </p>

            </div>


            {/* Task form */}
            {(!isTeamWorkspace || memberRole === "leader") && (

                <div className="bg-white rounded-xl shadow-md p-6">

                    <h2 className="text-xl font-bold text-fuchsia-800 mb-5">
                        {editingId ? "Edit Task" : "Create New Task"}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Task title */}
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


                        {/* Description */}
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


                        {/* Due date */}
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


                        {/* Personal task editing status */}
                        {!isTeamWorkspace && editingId && (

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


                        {/* Team member assignment */}
                        {isTeamWorkspace && (

                            <div>

                                <label className="block font-medium mb-1">
                                    Assign Task To
                                </label>

                                <select
                                    value={assignedTo}
                                    onChange={(e) => setAssignedTo(e.target.value)}
                                    required
                                    className="w-full border rounded-lg p-3"
                                >

                                    <option value="">
                                        Select a team member
                                    </option>

                                    {members.map((member) => (

                                        <option
                                            key={member._id}
                                            value={member.user._id}
                                        >
                                            {member.user.name} ({member.role})
                                        </option>

                                    ))}

                                </select>

                            </div>
                        )}


                        {/* Form buttons */}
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
            )}


            {/* Task list */}
            <div className="bg-white rounded-xl shadow-md p-6">

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-5">

                    <h2 className="text-xl font-bold text-fuchsia-800">
                        {isTeamWorkspace
                            ? "Team Task List"
                            : "My Task List"}
                    </h2>


                    {/* Task filter */}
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


                {/* Loading */}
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

                        {filteredTasks.map((task) => {

                            const isAssignedToCurrentUser =
                                String(task.assignedTo?._id) === String(currentUserId);

                            return (

                                <div
                                    key={task._id}
                                    className="border rounded-xl p-4 flex flex-col md:flex-row md:justify-between gap-4"
                                >

                                    {/* Task information */}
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


                                        {/* Team task information */}
                                        {isTeamWorkspace && (

                                            <>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    Assigned to: {task.assignedTo?.name || "Unknown"}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    Assigned by: {task.assignedBy?.name || "Unknown"}
                                                </p>
                                            </>

                                        )}


                                        {/* Overdue indicator */}
                                        {isTeamWorkspace && task.overdue && (

                                            <p className="text-sm font-semibold text-red-600 mt-2">
                                                Overdue
                                            </p>

                                        )}


                                        {/* Task status */}
                                        <span className="inline-block mt-2 px-3 py-1 rounded-full bg-fuchsia-100 text-fuchsia-800 text-sm capitalize">
                                            {task.status}
                                        </span>

                                    </div>


                                    {/* Task actions */}
                                    <div className="flex gap-2 items-start">

                                        {/* Personal task actions */}
                                        {!isTeamWorkspace && (

                                            <>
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
                                            </>

                                        )}


                                        {/* Leader can delete team tasks */}
                                        {isTeamWorkspace && memberRole === "leader" && (

                                            <button
                                                onClick={() => handleDelete(task._id)}
                                                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                                            >
                                                Delete
                                            </button>

                                        )}


                                        {/* Assigned member can update status */}
                                        {isTeamWorkspace && isAssignedToCurrentUser && (

                                            <select
                                                value={task.status}
                                                onChange={(e) =>
                                                    handleTeamStatusChange(
                                                        task._id,
                                                        e.target.value
                                                    )
                                                }
                                                className="border rounded-lg p-2"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="ongoing">Ongoing</option>
                                                <option value="completed">Completed</option>
                                            </select>

                                        )}

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                )}

            </div>

        </div>

    );
}

export default UserTasks;
