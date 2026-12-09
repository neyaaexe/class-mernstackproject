[35mfrontend/src/App.jsx[m[36m:[m[32m4[m[36m:[mimport [1;31mRegister[m from './pages/[1;31mregister[m'
[35mfrontend/src/App.jsx[m[36m:[m[32m19[m[36m:[m           <Route path="/[1;31mregister[m" element={<[1;31mRegister[m/>}/>
[35mfrontend/src/components/FormSchema/registerschema[m[36m:[m[32m2[m[36m:[mexport const [1;31mregister[mschema = z.object({
[35mfrontend/src/pages/login.jsx[m[36m:[m[32m76[m[36m:[m            Not yet [1;31mregister[med?
[35mfrontend/src/pages/login.jsx[m[36m:[m[32m77[m[36m:[m            <button type="button" className="text-blue-600 hover:underline ml-1 font-semibold" onClick={()=> navigate("/[1;31mregister[m")}>
[35mfrontend/src/pages/login.jsx[m[36m:[m[32m78[m[36m:[m                [1;31mRegister[m
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m4[m[36m:[mimport { [1;31mregister[mschema } from "../components/FormSchema/[1;31mregister[mschema";
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m7[m[36m:[mfunction [1;31mRegister[m()
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m10[m[36m:[m    const{[1;31mregister[m,handleSubmit,formState:{errors}} = useForm({resolver:zodResolver([1;31mregister[mschema) })
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m15[m[36m:[m            const response = await API.post("/auth/[1;31mregister[m", data);
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m18[m[36m:[m                alert("[1;31mregister[med successfully")
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m43[m[36m:[m                <div className="text-3xl text-emerald-800 font-serif text-center">[1;31mREGISTER[m PAGE</div>
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m46[m[36m:[m                <input className=" bg-emerald-600 border-b-cyan-900 rounded-2xl" type='text' required placeholder="please enter your username" {...[1;31mregister[m("name")}/>
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m50[m[36m:[m                <input className=" bg-emerald-600 border-b-cyan-900 rounded-2xl" type='email' required placeholder="please enter your email" {...[1;31mregister[m("email")}/>
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m54[m[36m:[m                <input className=" bg-emerald-600 border-b-cyan-900 rounded-2xl" type='password' required placeholder="please enter your password" {...[1;31mregister[m("password")}/>
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m58[m[36m:[m                <input className=" bg-emerald-600 border-b-cyan-900 rounded-2xl" type='number' required placeholder="please enter your age" {...[1;31mregister[m("age")}/>
[35mfrontend/src/pages/register.jsx[m[36m:[m[32m68[m[36m:[mexport default [1;31mRegister[m 
