import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../../components/api";


function UserDashboard()
{
    const location = useLocation();

    const [userdata, setUserdata] = useState("");
    const [count, setCount] = useState(0);

    // Team states
    const [teams, setTeams] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [teamData, setTeamData] = useState({
        name: "",
        description: ""
    });

    const [createdTeam, setCreatedTeam] = useState(null);
    const [loading, setLoading] = useState(false);

    // Get user information
    function user()
    {
        setUserdata(location.state);
        console.log("USER DATA:", location.state);
    }

    // Monitor counter
    useEffect(() => {
        console.log("COUNT:", count);
    }, [count]);

    // Test API endpoint
    const checkendpoint = async () => {
        try {
            const response = await API.get("/api/get");
            console.log(response.data);
        }
        catch(error) {
            console.log(error.response?.data || error.message);
        }
    };

    // Fetch teams
    const fetchTeams = async () => {
        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await API.get("/teams/my-teams", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setTeams(response.data.data);
            }

        }
        catch(error) {
            console.log("FETCH TEAMS ERROR:", error);
        }
        finally {
            setLoading(false);
        }
    };

    // Load teams when component opens
    useEffect(() => {
        fetchTeams();
    }, []);

    // Handle team form inputs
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
            const token = localStorage.getItem("token");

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

                alert("Team created successfully!");

                setCreatedTeam(response.data.data);

                setTeamData({
                    name: "",
                    description: ""
                });

                setShowCreateForm(false);

                fetchTeams();
            }

        }
        catch(error) {
            console.log("CREATE TEAM ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Unable to create team"
            );
        }
    };

    return(
        <div className="min-h-screen bg-fuchsia-50 p-6">

            {/* Dashboard heading */}

            <div className="bg-white rounded-xl shadow-md p-6 mb-6">

                <h1 className="text-3xl font-bold text-fuchsia-800">
                    Dashboard
                </h1>

                <p className="text-gray-600 mt-2">
                    Welcome to your dashboard!
                </p>

                <button
                    type="button"
                    onClick={user}
                    className="bg-emerald-800 text-white rounded-md px-4 py-2 mt-4"
                >
                    Get User Data
                </button>

                {userdata && (
                    <p className="mt-2 text-gray-600">
                        User: {JSON.stringify(userdata)}
                    </p>
                )}

            </div>

            {/* Counter */}

            <div className="bg-white rounded-xl shadow-md p-6 mb-6">

                <h2 className="text-xl font-bold text-fuchsia-800">
                    Counter: {count}
                </h2>

                <button
                    type="button"
                    onClick={() => setCount(count => count + 1)}
                    className="text-white bg-amber-500 px-5 py-2 rounded-md mt-3"
                >
                    Increase Count
                </button>

            </div>

            {/* API test */}

            <div className="bg-white rounded-xl shadow-md p-6 mb-6">

                <button
                    type="button"
                    onClick={checkendpoint}
                    className="bg-blue-800 text-white px-5 py-2 rounded-md"
                >
                    Test API
                </button>

            </div>

            {/* Team Projects */}

            <div className="bg-white rounded-xl shadow-md p-6">

                <div className="flex justify-between items-center flex-wrap gap-3">

                    <div>
                        <h2 className="text-2xl font-bold text-fuchsia-800">
                            My Team Projects
                        </h2>

                        <p className="text-gray-500 mt-1">
                            Create and manage your teams.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowCreateForm(true)}
                        className="bg-fuchsia-700 text-white px-4 py-2 rounded-md hover:bg-fuchsia-800"
                    >
                        + Create Team
                    </button>

                </div>

                {/* Create Team Form */}

                {showCreateForm && (

                    <form
                        onSubmit={createTeam}
                        className="mt-6 border border-gray-200 rounded-xl p-5 space-y-4 bg-fuchsia-50"
                    >

                        <h3 className="text-xl font-bold text-fuchsia-800">
                            Create New Team
                        </h3>

                        <div>

                            <label className="block mb-2 font-medium">
                                Team Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={teamData.name}
                                onChange={handleTeamChange}
                                placeholder="Enter team name"
                                required
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            />

                        </div>

                        <div>

                            <label className="block mb-2 font-medium">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={teamData.description}
                                onChange={handleTeamChange}
                                placeholder="Describe your team"
                                rows="3"
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            />

                        </div>

                        <div className="flex gap-3">

                            <button
                                type="submit"
                                className="bg-fuchsia-700 text-white px-5 py-2 rounded-md hover:bg-fuchsia-800"
                            >
                                Create
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowCreateForm(false)}
                                className="bg-gray-300 text-gray-800 px-5 py-2 rounded-md hover:bg-gray-400"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                )}

                {/* Generated Join Code */}

                {createdTeam && (

                    <div className="mt-5 bg-green-50 border border-green-300 rounded-xl p-5">

                        <h3 className="font-bold text-green-800">
                            Team created successfully!
                        </h3>

                        <p className="text-gray-700 mt-2">
                            Your team join code:
                        </p>

                        <p className="text-xl font-bold text-green-800 mt-2">
                            {createdTeam.joinCode}
                        </p>

                    </div>

                )}

                {/* Team List */}

                <div className="mt-6">

                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Your Teams
                    </h3>

                    {loading ? (

                        <p className="text-gray-500">
                            Loading teams...
                        </p>

                    ) : teams.length === 0 ? (

                        <p className="text-gray-500">
                            You haven't created or joined any teams yet.
                        </p>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {teams.map((team, index) => {

                                const teamDetails = team.team || team;

                                return (

                                    <div
                                        key={team._id || teamDetails._id || index}
                                        className="border rounded-xl p-5 hover:shadow-md transition"
                                    >

                                        <h3 className="text-xl font-bold text-fuchsia-800">
                                            {teamDetails.name}
                                        </h3>

                                        <p className="text-gray-500 mt-2">
                                            {teamDetails.description || "No description available."}
                                        </p>

                                        <p className="text-sm mt-3 font-medium capitalize">
                                            Role: {team.role || team.memberRole || "Member"}
                                        </p>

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
