import { useState } from "react";

const mockUser = {
  fullname: "Jane Doe",
  username: "janedoe",
  bio: "Web developer and blogger.",
  profile_img: "/src/imgs/user profile.png"
};

const EditProfilePage = () => {
  const [fullname, setFullname] = useState(mockUser.fullname);
  const [username, setUsername] = useState(mockUser.username);
  const [bio, setBio] = useState(mockUser.bio);
  const [profileImg, setProfileImg] = useState(mockUser.profile_img);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSuccess("Profile updated successfully!");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-purple-200 px-2">
      <form
        className="w-full max-w-md bg-white/90 p-8 rounded-2xl shadow-2xl border border-purple-100"
        onSubmit={handleSubmit}
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-purple-700">Edit Profile</h1>
        <div className="mb-5 flex flex-col items-center">
          <img
            src={profileImg}
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-purple-200 object-cover mb-2"
          />
          <input
            type="text"
            className="input-box w-full"
            placeholder="Avatar URL"
            value={profileImg}
            onChange={(e) => setProfileImg(e.target.value)}
          />
        </div>
        <div className="mb-5">
          <label className="block text-gray-700 mb-1 font-medium">Full Name</label>
          <input
            type="text"
            className="input-box w-full"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            required
          />
        </div>
        <div className="mb-5">
          <label className="block text-gray-700 mb-1 font-medium">Username</label>
          <input
            type="text"
            className="input-box w-full"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="mb-5">
          <label className="block text-gray-700 mb-1 font-medium">Bio</label>
          <textarea
            className="input-box w-full"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
          />
        </div>
        {error && <div className="text-red-500 text-center mb-4 font-medium">{error}</div>}
        {success && <div className="text-green-600 text-center mb-4 font-medium">{success}</div>}
        <button
          className="btn-dark w-full mt-2 py-3 text-lg rounded-full transition-transform active:scale-95 hover:bg-purple-800"
          type="submit"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default EditProfilePage;
