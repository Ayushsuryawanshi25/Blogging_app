import { useEffect, useState } from "react";
import Loader from "../components/loader.component";

const ManageBlogsPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/blogs")
      .then((res) => res.json())
      .then((data) => {
        setBlogs(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch blogs");
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    try {
      await fetch(`http://localhost:3000/blogs/${id}`, { method: "DELETE" });
      setBlogs((prev) => prev.filter((b) => b._id !== id));
      setSuccess("Blog deleted successfully!");
      setTimeout(() => setSuccess(""), 1500);
    } catch (err) {
      alert("Failed to delete blog");
    }
  };

  if (loading) return <Loader />;
  if (error) return <div className="text-red-500 text-center mt-8">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-10 text-center">Manage Blogs</h1>
      {success && <div className="text-green-600 text-center mb-4">{success}</div>}
      {blogs.length === 0 ? (
        <div className="text-center text-gray-400 text-xl py-20">
          <span className="block text-6xl mb-4">🗑️</span>
          No blogs found to manage.
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="group block rounded-xl shadow-lg border border-gray-200 bg-white hover:shadow-2xl transition overflow-hidden relative"
            >
              {blog.banner && (
                <img
                  src={blog.banner}
                  alt="banner"
                  className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              )}
              <div className="p-6 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-2">
                  {blog.author?.personal_info?.profile_img && (
                    <img
                      src={blog.author.personal_info.profile_img}
                      alt="author"
                      className="w-8 h-8 rounded-full border"
                    />
                  )}
                  <span className="text-sm text-gray-600">
                    {blog.author?.personal_info?.fullname || "Unknown"}
                  </span>
                  <span className="text-xs text-gray-400 ml-auto">
                    {blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString() : ""}
                  </span>
                </div>
                <h2 className="text-xl font-semibold mb-2">
                  {blog.title}
                </h2>
                <p className="text-gray-700 mb-3 line-clamp-3">{blog.des}</p>
                <div className="flex flex-wrap gap-2 mt-auto mb-4">
                  {blog.tags && blog.tags.map((tag, i) => (
                    <span key={i} className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
                <button className="btn-dark w-full" onClick={() => handleDelete(blog._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageBlogsPage;
