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
        </>
    )
}
export default Dashboard