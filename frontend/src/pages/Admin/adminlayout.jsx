import { Link, Outlet } from "react-router-dom"

function Admin()
{
    return(
        <>
       
        <div className="flex min-h-screen bg-fuchsia-50">
        <aside className="w-64 bg-fuchsia-200 text-black font-bold font-serif flex flex-col">
        <h1 className="text-2xl font-extrabold font-serif mb-10">
                  DELIVERY PANEL
        </h1>
        <nav className="flex flex-col gap-4">
            <Link to="/delivery/dashboard" className="p-3 rounded-lg hover:bg-fuchsia-700">dashboard</Link>
            <Link to="/delivery/settings" className="p-3 rounded-lg hover:bg-fuchsia-700">settings</Link>
            <Link to="/delivery/userdetails" className="p-3 rounded-lg hover:bg-fuchsia-700">UserDetails</Link>
            <Link to="/delivery/deliverystatus" className="p-3 rounded-lg hover:bg-fuchsia-700">delivery status</Link>
        </nav>
        
        </aside>
        <main className="flex-1 p-8">
            <Outlet />
        </main>
        </div>

        </>
    )
}
export default Admin