import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/loader.component";

const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  if (loading) return <Loader />;
  if (error) return <div className="text-red-500 text-center mt-8">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-10 text-center">Discover Blogs</h1>
      {blogs.length === 0 ? (
        <div className="text-center text-gray-400 text-xl py-20">
          <span className="block text-6xl mb-4">📝</span>
          No blogs found. Be the first to <Link to="/editor" className="text-purple-700 underline">write one</Link>!
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <Link
              to={`/blog/${blog._id}`}
              key={blog._id}
              className="group block rounded-xl shadow-lg border border-gray-200 bg-white hover:shadow-2xl transition overflow-hidden"
            >
              {blog.banner && (
                <img
                  src={blog.banner}
                  alt="banner"
                  className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-200"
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
                <h2 className="text-2xl font-semibold mb-2 group-hover:text-purple-700 transition-colors">
                  {blog.title}
                </h2>
                <p className="text-gray-700 mb-3 line-clamp-3">{blog.des}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {blog.tags && blog.tags.map((tag, i) => (
                    <span key={i} className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
      <div className="mt-12 flex justify-center">
        <Link to="/editor" className="btn-dark text-lg px-8 py-3">Write a Blog</Link>
      </div>
    </div>
  );
};

export default BlogListPage; 