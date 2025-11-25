import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Loader from "../components/loader.component";

const BlogPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/blogs/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBlog(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch blog");
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    try {
      await fetch(`http://localhost:3000/blogs/${id}`, { method: "DELETE" });
      navigate("/");
    } catch (err) {
      alert("Failed to delete blog");
    }
  };

  if (loading) return <Loader />;
  if (error) return <div className="text-red-500 text-center mt-8">{error}</div>;
  if (!blog) return <div className="text-center text-gray-400 text-xl py-20">Blog not found.</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link to="/" className="text-purple-700 hover:underline mb-6 inline-block">&larr; Back to Home</Link>
      {blog.banner && (
        <img
          src={blog.banner}
          alt="banner"
          className="w-full h-72 object-cover rounded-xl mb-8 shadow"
        />
      )}
      <h1 className="text-4xl font-bold mb-4 leading-tight">{blog.title}</h1>
      <div className="flex items-center gap-3 mb-6">
        {blog.author?.personal_info?.profile_img && (
          <img
            src={blog.author.personal_info.profile_img}
            alt="author"
            className="w-10 h-10 rounded-full border"
          />
        )}
        <span className="text-lg font-medium text-gray-700">
          {blog.author?.personal_info?.fullname || "Unknown"}
        </span>
        <span className="text-sm text-gray-400 ml-2">
          {blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString() : ""}
        </span>
        <div className="flex flex-wrap gap-2 ml-auto">
          {blog.tags && blog.tags.map((tag, i) => (
            <span key={i} className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-medium">
              #{tag}
            </span>
          ))}
        </div>
      </div>
      <div className="prose prose-lg max-w-none mb-10 text-gray-900">
        {Array.isArray(blog.content)
          ? blog.content.map((block, idx) => <p key={idx}>{block}</p>)
          : blog.content}
      </div>
      <button className="btn-dark" onClick={handleDelete}>Delete Blog</button>
    </div>
  );
};

export default BlogPage;
