import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { jwtDecode } from "jwt-decode";
import API from "../components/api";
function Login()
{  
    
    const navigate = useNavigate();
    const[formdata,setFormdata]=useState({
        username:"",
        password:"",
        email:"",
    })
    const handleChange=(e)=>
    {
        setFormdata({...formdata,[e.target.name]:e.target.value})
    }
    const formSubmit = async(e) =>
    {
        e.preventDefault()

        try {
            const response = await API.post("/auth/login", {
                email: formdata.email,
                password: formdata.password
            })

            console.log("DATABASE USER ID:", response.data.user?._id);
console.log("DATABASE USER EMAIL:", response.data.user?.email);
console.log("DATABASE USER ROLE:", response.data.user?.role);

            if(response.data.success)
            {

                localStorage.setItem("token",response.data.token)
                 
                const decode = jwtDecode(response.data.token)
                console.log(decode)
                console.log("LOGIN RESPONSE:", response.data);
                console.log("DECODED TOKEN:", decode);
                console.log("USER ROLE:", decode.role);
                console.log("LOGIN USER:", response.data.user);
                if(decode.role === "admin")
                {
                    alert("Admin login successful")
                    navigate("/Admin/dashboard")
                }
                else if(decode.role === "user")
                {
                    alert("User login successful")
                    navigate("/User/dashboard")
                }
                else
                {
                    localStorage.removeItem("token")
                    alert("Invalid user role")
                    navigate("/login")
                }
         
            }
            else
            {
                console.log(error.response)
            }
        }
        catch(error)
        {
            console.log(error.response)
            alert(error.response?.data?.message)
        }
    }
    return(
    <>
        <div className="min-h-screen flex items-center justify-center flex-col bg-fuchsia-600 ">
        <div className="flex flex-col items-center border-2 border-black rounded-xl p-10 bg-fuchsia-200 shadow-lg">
        <div className="text-black font-serif font-bold">LOGIN PAGE</div>
       
        <form className="flex flex-col gap-3 p-2" onSubmit={formSubmit}>
          <label>username</label>
          <input className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder="enter your username" required name="username" value={formdata.username} onChange={handleChange} />
        
          <label>email</label>
          <input className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" type="email" placeholder="enter your email" required name="email" value={formdata.email} onChange={handleChange} />
       
          <label>password</label>
          <input className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" type="password" placeholder="enter your password" required name="password" value={formdata.password} onChange={handleChange} />
          <button className="bg-blue-800 text-amber-50 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md" type='submit'>LOGIN</button>
          <p className = "text-sm text-gray-800 text-center mt-4">
            Not yet registered?
            <button type="button" className="text-blue-600 hover:underline ml-1 font-semibold" onClick={()=> navigate("/register")}>
                Register
            </button>
          </p>
        </form>
        </div>
        </div>
    </>
    )
}
export default Login 