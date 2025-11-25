import { Link } from "react-router-dom";

const user = {
  fullname: "Your Name",
  username: "yourusername",
  email: "youremail@example.com",
  profile_img: "/src/imgs/user profile.png"
};

const DashboardPage = () => (
  <div className="max-w-3xl mx-auto py-10 px-4">
    <h1 className="text-4xl font-bold mb-8 text-purple-700">Dashboard</h1>
    <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-8 mb-10">
      <img
        src={user.profile_img}
        alt="Profile"
        className="w-28 h-28 rounded-full border-4 border-purple-200 object-cover"
      />
      <div className="flex-1">
        <h2 className="text-2xl font-semibold mb-2">Welcome, {user.fullname}!</h2>
        <p className="text-gray-600 mb-1">@{user.username}</p>
        <p className="text-gray-500">{user.email}</p>
      </div>
    </div>
    <div className="grid md:grid-cols-3 gap-6">
      <Link to="/editor" className="bg-purple-100 hover:bg-purple-200 transition rounded-xl p-6 flex flex-col items-center shadow">
        <span className="text-3xl mb-2">✍️</span>
        <span className="font-semibold text-lg">Write a Blog</span>
      </Link>
      <Link to="/manage" className="bg-purple-100 hover:bg-purple-200 transition rounded-xl p-6 flex flex-col items-center shadow">
        <span className="text-3xl mb-2">🗂️</span>
        <span className="font-semibold text-lg">Manage Blogs</span>
      </Link>
      <Link to="/change-password" className="bg-purple-100 hover:bg-purple-200 transition rounded-xl p-6 flex flex-col items-center shadow">
        <span className="text-3xl mb-2">🔒</span>
        <span className="font-semibold text-lg">Change Password</span>
      </Link>
    </div>
  </div>
);

export default DashboardPage;
