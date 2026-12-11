
function AdminDashboard()
{
    return(
        <div className="space-y-6">

            <div className="bg-white rounded-xl shadow-md p-6">
                <h1 className="text-3xl font-bold text-fuchsia-800">
                    Admin Dashboard
                </h1>

                <p className="text-gray-600 mt-2">
                    Welcome to the admin panel. Manage your users and account settings here.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-fuchsia-600">
                    <h2 className="text-xl font-bold text-gray-700">
                        User Management
                    </h2>

                    <p className="text-gray-600 mt-2">
                        View and manage all registered users.
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
                    <h2 className="text-xl font-bold text-gray-700">
                        Admin Settings
                    </h2>

                    <p className="text-gray-600 mt-2">
                        Manage your admin account settings.
                    </p>
                </div>

            </div>

        </div>
    )
}

export default AdminDashboard
