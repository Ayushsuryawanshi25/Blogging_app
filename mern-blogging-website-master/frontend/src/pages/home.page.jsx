import { Link } from "react-router-dom";

const featuredBlogs = [
  { id: 1, title: "How to use React", author: "Jane Doe", des: "A beginner's guide to React." },
  { id: 2, title: "Understanding MongoDB", author: "John Smith", des: "Deep dive into MongoDB." },
];

const HomePage = () => (
  <div className="max-w-5xl mx-auto py-10 px-4">
    <div className="bg-gradient-to-r from-purple-200 via-white to-purple-100 rounded-2xl shadow-lg p-10 mb-10 text-center">
      <h1 className="text-5xl font-bold text-purple-700 mb-4">Welcome to Medium Clone</h1>
      <p className="text-xl text-gray-700 mb-6">Share your stories, read others, and join the blogging community.</p>
      <Link to="/editor" className="btn-dark px-8 py-3 text-lg rounded-full">Write a Blog</Link>
    </div>
    <h2 className="text-2xl font-semibold mb-6">Featured Blogs</h2>
    <div className="grid gap-8 md:grid-cols-2">
      {featuredBlogs.map((blog) => (
        <div key={blog.id} className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
          <div className="text-gray-600 mb-1">By {blog.author}</div>
          <p className="text-gray-700 mb-3">{blog.des}</p>
          <Link to={`/blog/${blog.id}`} className="text-purple-700 underline">Read More</Link>
        </div>
      ))}
    </div>
  </div>
);

export default HomePage;
