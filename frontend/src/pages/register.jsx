import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerschema } from "../components/FormSchema/registerschema";
import API from "../components/api";

function Register()
{
    const navigate = useNavigate();
    const{register,handleSubmit,formState:{errors}} = useForm({resolver:zodResolver(registerschema) })
    const onSubmit = async(data)=>
    {
        console.log(data)
        try{
            const response = await API.post("/users/register", data);
            if(response.data.success===true)
            {
                alert("registered successfully")
                navigate("/login",{
                    state:data
                })
            }
        }
        catch(error)
        {
             console.log(error.response?.data?.message);
        }
        
    }
    return(
        <>
            <div className="min-h-screen bg-emerald-400">
            <br/>
            
            <br/>
            <div className=" bg-pink-300 flex justify-center place-self-center border-2 border-b-emerald-900 rounded-2xl p-2 ">
            <form className="" onSubmit={handleSubmit(onSubmit)}>
                <div className="text-3xl text-emerald-800 font-serif text-center">REGISTER PAGE</div>
                
                <label className="text-black font-serif font-bold">USERNAME: </label>
                <input className=" bg-emerald-600 border-b-cyan-900 rounded-2xl" type='text' required placeholder="please enter your username" {...register("name")}/>
                <p>{errors.name?.message}</p>
                
                <label  className="text-black  font-serif font-bold">EMAIL: </label>
                <input className=" bg-emerald-600 border-b-cyan-900 rounded-2xl" type='email' required placeholder="please enter your email" {...register("email")}/>
                <p>{errors.email?.message}</p>
             
                <label className="text-black  font-serif font-bold">PASSWORD: </label>
                <input className=" bg-emerald-600 border-b-cyan-900 rounded-2xl" type='password' required placeholder="please enter your password" {...register("password")}/>
                <p>{errors.password?.message}</p>
             
                <label  className="text-black font-serif font-bold">AGE: </label>
                <input className=" bg-emerald-600 border-b-cyan-900 rounded-2xl" type='number' required placeholder="please enter your age" {...register("age")}/>
                <p>{errors.age?.message}</p>
                <label>role</label>
                <select className="border border-gray-300 rounded-md py-2 px-4" name="role" {...register("role")}>
                    <option value="">Select your role</option>
                    <option value="user">User</option>
                    <option value="delivery-man">Delivery Man</option>
                    <option value="admin">Admin</option>
                </select>
                <p>{errors.role?.message}</p>
                <button className="bg-green-200 border-2 rounded font-serif p-1.5" type="submit"  >submit</button>                
            </form>
            </div>
            </div>
        </>
    )
}
export default Register 