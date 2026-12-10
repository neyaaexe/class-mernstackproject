
import { useEffect, useState } from "react";
import API from "./api";

function ProfileSettings({ role }) {
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        age: ""
    });

    const [photo, setPhoto] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    const fetchProfile = async () => {
        try {
            const response = await API.get("/users/my-profile", {
                headers
            });

            setProfile({
                name: response.data.data.name || "",
                email: response.data.data.email || "",
                age: response.data.data.age || ""
            });
        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };

    const fetchPhoto = async () => {
        try {
            const response = await API.get("/users/get-profile-photo", {
                headers
            });

            setPhoto(response.data.imageUrl);
        } catch (error) {
            setPhoto("");
        }
    };

    useEffect(() => {
        fetchProfile();
        fetchPhoto();
    }, []);

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const updateProfile = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await API.patch(
                "/users/updateprofile",
                profile,
                { headers }
            );

            alert(response.data.message);
            fetchProfile();
        } catch (error) {
            alert(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    const uploadPhoto = async () => {
        if (!selectedFile) {
            alert("Please select a photo first");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("profilePhoto", selectedFile);

            const response = await API.post(
                "/users/upload-profile-photo",
                formData,
                { headers }
            );

            alert(response.data.message);

            setSelectedFile(null);
            fetchPhoto();
        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-3xl font-extrabold text-fuchsia-900 font-serif">
                    {role} Settings
                </h1>

                <p className="text-gray-600 mt-2">
                    Manage your profile and account information.
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6">

                <h2 className="text-xl font-bold text-fuchsia-800 mb-5">
                    Profile Photo
                </h2>

                <div className="flex flex-col sm:flex-row items-center gap-6">

                    {photo ? (
                        <img
                            src={photo}
                            alt="Profile"
                            className="w-28 h-28 rounded-full object-cover border-4 border-fuchsia-200"
                        />
                    ) : (
                        <div className="w-28 h-28 rounded-full bg-fuchsia-100 flex items-center justify-center text-fuchsia-700 text-3xl font-bold">
                            {profile.name.charAt(0).toUpperCase()}
                        </div>
                    )}

                    <div className="space-y-3">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setSelectedFile(e.target.files[0])
                            }
                        />

                        <button
                            type="button"
                            onClick={uploadPhoto}
                            className="bg-fuchsia-700 text-white px-5 py-2 rounded-lg hover:bg-fuchsia-900"
                        >
                            Upload Photo
                        </button>
                    </div>

                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6">

                <h2 className="text-xl font-bold text-fuchsia-800 mb-5">
                    Personal Information
                </h2>

                <form onSubmit={updateProfile} className="space-y-4">

                    <div>
                        <label className="block font-semibold mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={profile.name}
                            onChange={handleChange}
                            className="w-full border border-fuchsia-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={profile.email}
                            onChange={handleChange}
                            className="w-full border border-fuchsia-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2">
                            Age
                        </label>

                        <input
                            type="number"
                            name="age"
                            value={profile.age}
                            onChange={handleChange}
                            className="w-full border border-fuchsia-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-fuchsia-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-fuchsia-900 disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Save Changes"}
                    </button>

                </form>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-xl font-bold text-fuchsia-800">
                    Account Information
                </h2>

                <p className="mt-3 text-gray-600">
                    Account Role: <span className="font-bold">{role}</span>
                </p>
            </div>

        </div>
    );
}

export default ProfileSettings;
