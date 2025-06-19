import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as apiService from "../services/apiService.js";
import "./ProfileEditForm.css"

function ProfileEditForm() {
    const [user, setUser] = useState({
        username: "",
        email: "",
        profile_image_url: ""
    });

    const [password, setPassword] = useState(""); // separate password state
    const [file, setFile] = useState(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleFile = (e) => {
        setFile(e.target.files[0]);
    };

    const fetchUser = async () => {
        setIsLoading(true);
        setError("");

        try {
            const token = localStorage.getItem("token");
            const data = await apiService.getProfile(token);
            setUser(data);
        } catch (error) {
            setError(error.message);
            if (error.status === 401 || error.status === 403) {
                navigate("/");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const token = localStorage.getItem("token");
            const formData = new FormData();

            formData.append("username", user.username || "");
            formData.append("email", user.email || "");
            formData.append("password", password || "");

            if (file) {
                formData.append("profile_image", file);
            }

            const data = await apiService.editProfile(token, user.id, formData);
            setUser(data);
            setPassword(""); // clear password field after save
            navigate("/users/profile")
        } catch (error) {
            setError(error.message);
            if (error.status === 401 || error.status === 403) {
                navigate("/");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        const confirmed = confirm("Are you sure you want to delete your profile?");
        if (!confirmed) return;

        setIsLoading(true);
        setError("");

        try {
            const token = localStorage.getItem("token");
            await apiService.deleteProfile(token, user.id);
            alert("Profile successfully deleted");
            localStorage.removeItem("token");
            navigate("/");
        } catch (error) {
            setError(error.message);
            if (error.status === 401 || error.status === 403) {
                navigate("/");
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    return (
        <div content='content' id="user-edit">
            <h1>Edit Profile</h1>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form id="user-edit-form" onSubmit={handleEdit}>
                <div className="form-input-fields">
                    <label htmlFor="profile_image">Upload image:</label>
                    <input
                        type="file"
                        name="profile_image"
                        onChange={handleFile}
                    />

                    {/* Preview uploaded file */}
                    {file && (
                        <div className="preview-container">
                            {file && <img className="img-preview" src={URL.createObjectURL(file)} alt="Uploaded preview" />}
                        </div>
                    )}

                    {/* Show current profile image */}
                    {user.profile_image_url && !file && (
                        <img
                            src={`${import.meta.env.VITE_API_URL}${user.profile_image_url}`}
                            alt="Current profile"
                        />
                    )}

                    <div className="input-section">
                        <label htmlFor="username">Username: </label>
                        <input
                            type="text"
                            id="username"
                            value={user.username || ""}
                            onChange={(event) =>
                                setUser((prev) => ({ ...prev, username: event.target.value }))
                            }
                            required
                        />
                    </div>

                    <div className="input-section">
                        <label htmlFor="email">Email: </label>
                        <input
                            type="text"
                            id="email"
                            value={user.email || ""}
                            onChange={(event) =>
                                setUser((prev) => ({ ...prev, email: event.target.value }))
                            }
                            required
                        />
                    </div>

                    <div className="input-section">
                        <label htmlFor="password">Password: </label>
                        <input
                            type="password"
                            id="password"
                            value={password || ""}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="edit-options">
                    <button onClick={() => navigate(-1)} type="button">
                        Cancel
                    </button>
                    <button className="cta" type="submit" disabled={isLoading}>
                        {isLoading ? "Saving..." : "Save"}
                    </button>
                </div>

                <div className="push-button-center-container">
                    <button className="delete-btn" onClick={handleDelete} type="button" disabled={isLoading}>
                        Delete Profile
                    </button>
                </div>
            </form>
        </div>
    );
}

export default ProfileEditForm;
