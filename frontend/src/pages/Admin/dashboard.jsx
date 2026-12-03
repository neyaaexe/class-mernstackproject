import API from "../../components/api";
import { useState, useEffect } from "react";
function AdminDashboard()
{
     const [users,setUsers]=useState([]);
     const displayUsers=async()=>{
    try{
        const token = localStorage.getItem("token");
        console.log("Token:", token);
        const response = await API.get("/users/getusers", {
        headers: {
            Authorization: `Bearer ${token}`
        }
        });   

        if(response.data.success)
        {
            setUsers(response.data.data)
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
    }
        useEffect(() => {
            displayUsers();
        }, []);
    return(
       <>
       <table className="min-w-full border-collapse border border-gray-300">
        <thead>
            <tr>    
                <th className="border border-gray-300 px-4 py-2">Name</th>
                <th className="border border-gray-300 px-4 py-2">Email</th>

                <th className="border border-gray-300 px-4 py-2">Age</th>
                <th className="border border-gray-300 px-4 py-2">Role</th>
            </tr>       
        </thead>
        <tbody>
            {users.map((user) => (
                <tr key={user._id}>
                    <td className="border border-gray-300 px-4 py-2">{user.name}</td>
                    <td className="border border-gray-300 px-4 py-2">{user.email}</td>
                    <td className="border border-gray-300 px-4 py-2">{user.age}</td>        
                </tr>
            ))}   
        </tbody>  
       </table>
       </>
    )
}
export default AdminDashboard