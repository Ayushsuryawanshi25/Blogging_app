import { Link } from "react-router-dom";

const user = {
  fullname: "Jane Doe",
  username: "janedoe",
  bio: "Web developer and blogger.",
  profile_img: "/src/imgs/user profile.png"
};

const blogs = [
  { id: 1, title: "How to use React", des: "A beginner's guide to React." },
  { id: 2, title: "Understanding MongoDB", des: "Deep dive into MongoDB." },
];

const ProfilePage = () => (
  <div className="max-w-3xl mx-auto py-10 px-4">
    <div className="flex flex-col items-center mb-10">
      <img
        src={user.profile_img}
        alt="Profile"
        className="w-28 h-28 rounded-full border-4 border-purple-200 object-cover mb-4"
      />
      <h1 className="text-3xl font-bold text-purple-700 mb-1">{user.fullname}</h1>
      <p className="text-gray-600 mb-1">@{user.username}</p>
      <p className="text-gray-500 mb-4">{user.bio}</p>
      <Link to="/edit-profile" className="btn-dark px-6 py-2 text-base">Edit Profile</Link>
    </div>
    <h2 className="text-2xl font-semibold mb-4">My Blogs</h2>
    {blogs.length === 0 ? (
      <div className="text-gray-400 text-lg">You haven't written any blogs yet.</div>
    ) : (
      <ul className="space-y-6">
        {blogs.map((blog) => (
          <li key={blog.id} className="border p-4 rounded-lg shadow bg-white">
            <h3 className="text-xl font-semibold mb-1">{blog.title}</h3>
            <p className="text-gray-700">{blog.des}</p>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default ProfilePage;
