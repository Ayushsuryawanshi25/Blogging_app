import { useState } from "react";

const EditorPage = () => {
  const [title, setTitle] = useState("");
  const [des, setDes] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [banner, setBanner] = useState("");
  const [author, setAuthor] = useState("");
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
      setSuccess("Blog published!");
      setLoading(false);
      setTitle("");
      setDes("");
      setContent("");
      setTags("");
      setBanner("");
      setAuthor("");
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-purple-700">Write a Blog</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow">
        <input
          className="input-box"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          className="input-box"
          type="text"
          placeholder="Short Description"
          value={des}
          onChange={(e) => setDes(e.target.value)}
        />
        <textarea
          className="input-box"
          placeholder="Content (one paragraph per line)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          required
        />
        <input
          className="input-box"
          type="text"
          placeholder="Tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <input
          className="input-box"
          type="text"
          placeholder="Banner Image URL (optional)"
          value={banner}
          onChange={(e) => setBanner(e.target.value)}
        />
        <input
          className="input-box"
          type="text"
          placeholder="Author ID (for demo)"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
        {error && <div className="text-red-500">{error}</div>}
        {success && <div className="text-green-600">{success}</div>}
        <button className="btn-dark w-full" type="submit" disabled={loading}>
          {loading ? "Publishing..." : "Publish Blog"}
        </button>
      </form>
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-2">Live Preview</h2>
        <div className="prose prose-lg bg-gray-50 p-4 rounded-xl min-h-[120px]">
          <h1>{title}</h1>
          <p className="text-gray-600 mb-2">{des}</p>
          {banner && <img src={banner} alt="banner" className="w-full h-48 object-cover rounded mb-4" />}
          {content.split("\n").map((block, idx) => (
            <p key={idx}>{block}</p>
          ))}
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.split(",").map((tag, i) => (
              tag.trim() && <span key={i} className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-medium">#{tag.trim()}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorPage;
