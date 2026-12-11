
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function UserDashboard() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [teams, setTeams] = useState([]);

    const [loadingTasks, setLoadingTasks] = useState(true);
    const [loadingTeams, setLoadingTeams] = useState(true);
    const [creating, setCreating] = useState(false);
    const [joining, setJoining] = useState(false);
    const [deletingTeamId, setDeletingTeamId] = useState(null);

    const [showCreateForm, setShowCreateForm] = useState(false);
    const [showJoinForm, setShowJoinForm] = useState(false);

    const [joinCode, setJoinCode] = useState("");

    const [teamData, setTeamData] = useState({
        name: "",
        description: ""
    });

    const [createdTeam, setCreatedTeam] = useState(null);

    const token = localStorage.getItem("token");


    // Fetch personal tasks
    const fetchTasks = useCallback(async () => {
        try {
            setLoadingTasks(true);

            const response = await API.get("/tasks/my-tasks", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setTasks(response.data.data || []);
            }

        } catch (error) {
            console.log(
                "FETCH TASKS ERROR:",
                error.response?.data || error.message
            );

        } finally {
            setLoadingTasks(false);
        }
    }, [token]);


    // Fetch teams
    const fetchTeams = useCallback(async () => {
        try {
            setLoadingTeams(true);

            const response = await API.get("/teams/my-teams", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setTeams(response.data.data || []);
            }

        } catch (error) {
            console.log(
                "FETCH TEAMS ERROR:",
                error.response?.data || error.message
            );

        } finally {
            setLoadingTeams(false);
        }
    }, [token]);


    // Load dashboard data
    useEffect(() => {
        fetchTasks();
        fetchTeams();
    }, [fetchTasks, fetchTeams]);


    // Personal task statistics
    const pendingTasks = tasks.filter(
        task => task.status === "pending"
    ).length;

    const ongoingTasks = tasks.filter(
        task => task.status === "ongoing"
    ).length;

    const completedTasks = tasks.filter(
        task => task.status === "completed"
    ).length;


    // Latest five tasks
    const latestTasks = [...tasks]
        .sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5);


    // Task status styling
    const getStatusStyle = (status) => {

        if (status === "completed") {
            return "bg-green-100 text-green-700";
        }

        if (status === "ongoing") {
            return "bg-blue-100 text-blue-700";
        }

        return "bg-yellow-100 text-yellow-700";
    };


    // Handle team form input
    const handleTeamChange = (e) => {

        setTeamData({
            ...teamData,
            [e.target.name]: e.target.value
        });
    };


    // Create team
    const createTeam = async (e) => {
        e.preventDefault();

        try {
            setCreating(true);

            const response = await API.post(
                "/teams/create",
                teamData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {

                setCreatedTeam(
                    response.data.data?.team
                        ? response.data.data
                        : response.data
                );

                setTeamData({
                    name: "",
                    description: ""
                });

                setShowCreateForm(false);

                await fetchTeams();

                alert("Team created successfully!");
            }

        } catch (error) {
            console.log(
                "CREATE TEAM ERROR:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to create team."
            );

        } finally {
            setCreating(false);
        }
    };


    // Join existing team
    const joinTeam = async (e) => {
        e.preventDefault();

        if (!joinCode.trim()) {
            alert("Please enter a team join code.");
            return;
        }

        try {
            setJoining(true);

            const response = await API.post(
                "/teams/join",
                {
                    joinCode: joinCode.trim().toUpperCase()
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {

                alert(
                    response.data.message ||
                    "You have successfully joined the team!"
                );

                setJoinCode("");
                setShowJoinForm(false);

                await fetchTeams();
            }

        } catch (error) {
            console.log(
                "JOIN TEAM ERROR:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to join team. Please check the code."
            );

        } finally {
            setJoining(false);
        }
    };


    // Delete team
    const deleteTeam = async (teamId, teamName) => {

        const confirmDelete = window.confirm(
            `Are you sure you want to permanently delete "${teamName}"? All team tasks and membership records will also be deleted.`
        );

        if (!confirmDelete) return;

        try {
            setDeletingTeamId(teamId);

            const response = await API.delete(
                `/teams/${teamId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {

                alert(response.data.message);

                await fetchTeams();

                setCreatedTeam(null);
            }

        } catch (error) {
            console.log(
                "DELETE TEAM ERROR:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to delete team."
            );

        } finally {
            setDeletingTeamId(null);
        }
    };


    // Open personal workspace
    const openPersonalWorkspace = () => {
        navigate("/user/tasks");
    };


    // Open selected team workspace
    const openTeam = (team, role) => {

        const teamDetails = team.team || team;

        navigate("/user/tasks", {
            state: {
                workspaceType: "team",
                teamId: teamDetails._id,
                teamName: teamDetails.name,
                memberRole: role
            }
        });
    };


    return (

        <div className="min-h-screen bg-fuchsia-50 p-5 md:p-8">

            {/* Welcome section */}
            <div className="bg-gradient-to-r from-fuchsia-800 to-purple-700 text-white rounded-2xl p-7 md:p-9 shadow-lg mb-8">

                <p className="text-fuchsia-200 text-sm font-semibold">
                    YOUR WORKSPACE
                </p>

                <h1 className="text-3xl md:text-4xl font-bold mt-2">
                    Welcome Back!
                </h1>

                <p className="text-fuchsia-100 mt-3">
                    Manage your personal work and collaborate with your teams.
                </p>

            </div>


            {/* Personal Task Overview */}
            <div className="mb-8">

                <h2 className="text-2xl font-bold text-fuchsia-900 mb-5">
                    Personal Task Overview
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                    <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
                        <p className="text-gray-500 font-medium">
                            Pending Tasks
                        </p>

                        <h3 className="text-3xl font-bold text-yellow-600 mt-3">
                            {loadingTasks ? "..." : pendingTasks}
                        </h3>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
                        <p className="text-gray-500 font-medium">
                            Ongoing Tasks
                        </p>

                        <h3 className="text-3xl font-bold text-blue-600 mt-3">
                            {loadingTasks ? "..." : ongoingTasks}
                        </h3>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
                        <p className="text-gray-500 font-medium">
                            Completed Tasks
                        </p>

                        <h3 className="text-3xl font-bold text-green-600 mt-3">
                            {loadingTasks ? "..." : completedTasks}
                        </h3>
                    </div>

                </div>

            </div>


            {/* Latest Personal Tasks */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">

                <div className="flex justify-between items-center flex-wrap gap-3 mb-5">

                    <div>
                        <h2 className="text-xl font-bold text-fuchsia-900">
                            Latest Personal Tasks
                        </h2>

                        <p className="text-gray-500 text-sm mt-1">
                            Your recently created tasks.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openPersonalWorkspace}
                        className="text-fuchsia-700 font-semibold hover:text-fuchsia-900"
                    >
                        View All Tasks →
                    </button>

                </div>


                {loadingTasks ? (

                    <p className="text-gray-500 py-4">
                        Loading tasks...
                    </p>

                ) : latestTasks.length === 0 ? (

                    <div className="text-center py-8 bg-fuchsia-50 rounded-xl">

                        <p className="text-gray-600">
                            You haven't created any personal tasks yet.
                        </p>

                        <button
                            type="button"
                            onClick={openPersonalWorkspace}
                            className="mt-4 bg-fuchsia-700 text-white px-5 py-2 rounded-lg hover:bg-fuchsia-800"
                        >
                            Create Your First Task
                        </button>

                    </div>

                ) : (

                    <div className="space-y-3">

                        {latestTasks.map(task => (

                            <div
                                key={task._id}
                                className="border border-gray-100 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                            >

                                <div>
                                    <h3 className="font-semibold text-gray-800">
                                        {task.title}
                                    </h3>

                                    <p className="text-gray-500 text-sm mt-1">
                                        Due: {
                                            task.dueDate
                                                ? new Date(task.dueDate).toLocaleDateString()
                                                : "Not specified"
                                        }
                                    </p>
                                </div>

                                <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize w-fit ${getStatusStyle(task.status)}`}>
                                    {task.status}
                                </span>

                            </div>

                        ))}

                    </div>

                )}

            </div>


            {/* Personal Workspace */}
            <div className="mb-8">

                <h2 className="text-2xl font-bold text-fuchsia-900 mb-5">
                    My Personal Projects
                </h2>

                <button
                    type="button"
                    onClick={openPersonalWorkspace}
                    className="w-full text-left bg-white rounded-xl shadow-md p-6 border border-fuchsia-100 hover:border-fuchsia-400 hover:shadow-lg transition"
                >

                    <h3 className="text-xl font-bold text-fuchsia-800">
                        My Personal Workspace
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Create, organize and track your individual tasks.
                    </p>

                    <div className="mt-5 flex justify-between items-center">

                        <span className="text-fuchsia-700 font-semibold">
                            Open Personal Workspace
                        </span>

                        <span className="text-fuchsia-700 text-xl">
                            →
                        </span>

                    </div>

                </button>

            </div>


            {/* Team Projects */}
            <div className="bg-white rounded-xl shadow-md p-6">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div>
                        <h2 className="text-2xl font-bold text-fuchsia-900">
                            My Team Projects
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Collaborate with your team and manage shared tasks.
                        </p>
                    </div>


                    <div className="flex flex-wrap gap-3">

                        <button
                            type="button"
                            onClick={() => {
                                setShowJoinForm(!showJoinForm);
                                setShowCreateForm(false);
                            }}
                            className="bg-purple-700 text-white px-5 py-3 rounded-lg hover:bg-purple-800"
                        >
                            {showJoinForm ? "Cancel" : "+ Join Team"}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setShowCreateForm(!showCreateForm);
                                setShowJoinForm(false);
                            }}
                            className="bg-fuchsia-700 text-white px-5 py-3 rounded-lg hover:bg-fuchsia-800"
                        >
                            {showCreateForm ? "Cancel" : "+ Create Team"}
                        </button>

                    </div>

                </div>


                {/* Join Team Form */}
                {showJoinForm && (

                    <form
                        onSubmit={joinTeam}
                        className="mt-6 bg-purple-50 border border-purple-200 rounded-xl p-6 space-y-4"
                    >

                        <h3 className="text-xl font-bold text-purple-900">
                            Join an Existing Team
                        </h3>

                        <p className="text-gray-600 text-sm">
                            Enter the team join code shared by your team leader.
                        </p>

                        <div>

                            <label className="block font-medium mb-2 text-gray-700">
                                Team Join Code
                            </label>

                            <input
                                type="text"
                                value={joinCode}
                                onChange={(e) =>
                                    setJoinCode(e.target.value.toUpperCase())
                                }
                                placeholder="Enter 8-character code"
                                maxLength={8}
                                required
                                className="w-full border border-purple-200 rounded-lg p-3 uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-purple-400"
                            />

                        </div>

                        <button
                            type="submit"
                            disabled={joining}
                            className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800 disabled:opacity-60"
                        >
                            {joining ? "Joining..." : "Join Team"}
                        </button>

                    </form>

                )}


                {/* Newly created team code */}
                {createdTeam && (

                    <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-5">

                        <h3 className="font-bold text-green-800">
                            Team created successfully!
                        </h3>

                        <p className="text-gray-600 mt-2">
                            Share this code with people you want to invite.
                        </p>

                        <p className="text-xl font-bold text-green-800 mt-3 tracking-widest">
                            {createdTeam.joinCode || createdTeam.team?.joinCode}
                        </p>

                    </div>

                )}


                {/* Create team form */}
                {showCreateForm && (

                    <form
                        onSubmit={createTeam}
                        className="mt-6 bg-fuchsia-50 border border-fuchsia-100 rounded-xl p-6 space-y-4"
                    >

                        <h3 className="text-xl font-bold text-fuchsia-900">
                            Create New Team
                        </h3>

                        <div>
                            <label className="block font-medium mb-2">
                                Team Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={teamData.name}
                                onChange={handleTeamChange}
                                placeholder="Enter team name"
                                required
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-2">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={teamData.description}
                                onChange={handleTeamChange}
                                placeholder="Describe your team"
                                rows="3"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={creating}
                            className="bg-fuchsia-700 text-white px-6 py-3 rounded-lg hover:bg-fuchsia-800 disabled:opacity-60"
                        >
                            {creating ? "Creating..." : "Create Team"}
                        </button>

                    </form>

                )}


                {/* Team list */}
                <div className="mt-7">

                    <h3 className="text-lg font-bold text-gray-800 mb-5">
                        Your Teams
                    </h3>

                    {loadingTeams ? (

                        <p className="text-gray-500">
                            Loading teams...
                        </p>

                    ) : teams.length === 0 ? (

                        <div className="text-center py-8 bg-fuchsia-50 rounded-xl">

                            <p className="text-gray-600">
                                You haven't created or joined any teams yet.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {teams.map((team, index) => {

                                const teamDetails = team.team || team;

                                const role =
                                    team.role ||
                                    team.memberRole ||
                                    "member";

                                const teamJoinCode =
                                    team.joinCode ||
                                    teamDetails.joinCode;

                                return (

                                    <div
                                        key={team._id || teamDetails._id || index}
                                        className="border border-fuchsia-100 rounded-xl p-5 hover:shadow-md transition"
                                    >

                                        <div className="flex justify-between items-start gap-3">

                                            <div>
                                                <h3 className="text-xl font-bold text-fuchsia-900">
                                                    {teamDetails.name}
                                                </h3>

                                                <p className="text-gray-500 mt-2 text-sm">
                                                    {teamDetails.description || "No description available."}
                                                </p>
                                            </div>

                                            <span className="bg-fuchsia-100 text-fuchsia-800 px-3 py-1 rounded-full text-xs font-bold capitalize">
                                                {role}
                                            </span>

                                        </div>


                                        {/* Team join code - Leader only */}
                                        {role === "leader" && (

                                            <div className="mt-4 bg-fuchsia-50 rounded-lg p-3">

                                                <p className="text-xs text-gray-500 font-medium">
                                                    TEAM JOIN CODE
                                                </p>

                                                <div className="flex justify-between items-center gap-2">

                                                    <p className="text-lg font-bold text-fuchsia-800 tracking-widest mt-1">
                                                        {teamJoinCode || "Code not provided by server"}
                                                    </p>

                                                    {teamJoinCode && (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                navigator.clipboard.writeText(teamJoinCode);
                                                                alert("Team join code copied!");
                                                            }}
                                                            className="text-sm text-fuchsia-700 font-semibold hover:text-fuchsia-900"
                                                        >
                                                            Copy
                                                        </button>
                                                    )}

                                                </div>

                                            </div>

                                        )}


                                        {/* Team actions */}
                                        <div className="flex flex-col gap-3 mt-5">

                                            <button
                                                type="button"
                                                onClick={() => openTeam(team, role)}
                                                className="w-full bg-fuchsia-700 text-white py-3 rounded-lg hover:bg-fuchsia-800"
                                            >
                                                Open Team Project →
                                            </button>


                                            {/* Delete team - Leader only */}
                                            {role === "leader" && (

                                                <button
                                                    type="button"
                                                    onClick={() => deleteTeam(teamDetails._id, teamDetails.name)}
                                                    disabled={deletingTeamId === teamDetails._id}
                                                    className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 disabled:opacity-50"
                                                >
                                                    {deletingTeamId === teamDetails._id
                                                        ? "Deleting..."
                                                        : "Delete Team"}
                                                </button>

                                            )}

                                        </div>

                                    </div>

                                );
                            })}

                        </div>

                    )}

                </div>

            </div>

        </div>

    );
}

export default UserDashboard;
