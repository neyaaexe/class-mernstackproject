import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";

function Dashboard()
{
    const location=useLocation(" ");
    const[userdata,setUserdata]=useState(" ");
    function user()
    {
        setUserdata(location.state)
        console.log(userdata)
    }
    const[count,setCount]=useState(0);
    useEffect(
        ()=>{
            console.log(count)
        },[count]
    )

    const checkendpoint=async()=>{
        const response = await API.get("/api/get");
        console.log(response.data);
    }
    
    const [showCreateForm, setShowCreateForm] = useState(false);

    const [teamData, setTeamData] = useState({
        name: "",
        description: ""
    });

    const [createdTeam, setCreatedTeam] = useState(null);

    const handleTeamChange = (e) => {
    setTeamData({
        ...teamData,
        [e.target.name]: e.target.value
    });
    };

    const createTeam = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.post("/teams/create", teamData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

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

        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to create team"
            );
        }
    };

    return(
        <>
        <div className="min-h-screen flex flex-col justify-center items-center">
        <div className="text-emerald-600 font-serif font-bold">Dashboard page</div>
        <br/><br/>
        <button type="submit" className="bg-emerald-800 rounded" onClick={user}>click</button>
        <br/><br/>
        <button className="text-3xl border-2 round-md focus:border-amber-950 border-amber-200 bg-amber-300 p-3" type="button" onClick={()=>setCount(count=>count+1)}>count</button>
         <br/><br/>
        <button className="text-2xl border-2 round-md focus:border-amber-950 border-amber-200 bg-amber-300 p-3" type="button" onClick={()=>checkendpoint}>blah</button>
        </div>
        <div className="flex gap-3 mt-4">

        <button
            onClick={() => setShowCreateForm(true)}
            className="bg-fuchsia-700 text-white px-4 py-2 rounded-md hover:bg-fuchsia-800"
        >
            + Create Team
        </button>

    </div>

    {showCreateForm && (

        <form
            onSubmit={createTeam}
            className="mt-5 border rounded-xl p-5 space-y-4"
        >

            <h3 className="text-lg font-bold text-fuchsia-800">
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
                    className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                     rows="3"
                />
            </div>

            <div className="flex gap-3">

                <button
                    type="submit"
                    className="bg-fuchsia-700 text-white px-4 py-2 rounded-md hover:bg-fuchsia-800"
                >
                    Create
                </button>

                <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400"
                >
                    Cancel
                </button>

            </div>

        </form>

    )}
        
        
        </>
    )
}
export default Dashboard