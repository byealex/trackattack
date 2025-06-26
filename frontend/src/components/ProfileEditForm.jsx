import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as apiService from "../services/apiService.js";
import "../styles/ProfileEditForm.css"

function ProfileEditForm() {
    const [user, setUser] = useState({
        username: "",
        email: "",
        profile_image_url: ""
    });

    // separate password state (not prefilled for security)
    const [password, setPassword] = useState("");

    // For storing the uploaded image file
    const [file, setFile] = useState(null);

    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    // Handle file input selection
    const handleFile = (e) => {
        setFile(e.target.files[0]);
    };

    // Load the current user's profile (for form prefilling)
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

    // Submit the edited user data
    const handleEdit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const token = localStorage.getItem("token");

            // Create a new FormData object to send user updates as multipart/form-data
            // This format allows us to send both text fields (like username, email) and binary data (like images)
            const formData = new FormData();

            // Append updated user fields to the FormData object
            formData.append("username", user.username);
            formData.append("email", user.email);
            formData.append("password", password); // password is required for editing

            // Add profile image if selected
            if (file) {
                formData.append("profile_image", file);
            }

            await apiService.editProfile(token, user.id, formData);
            // setUser(data);
            // setPassword(""); // clear password field after save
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
                        id="profile_image"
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
                        <div className="preview-container">
                            <img
                                className="img-preview"
                                src={`${import.meta.env.VITE_API_URL}${user.profile_image_url}`}
                                alt="Current profile picture"
                            />
                        </div>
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
                    <button className="cta" type="submit">
                        Save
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
