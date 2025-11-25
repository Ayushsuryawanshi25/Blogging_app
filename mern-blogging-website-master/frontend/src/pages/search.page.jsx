import { useState } from "react";

const mockResults = [
  { id: 1, title: "How to use React", author: "Jane Doe", des: "A beginner's guide to React." },
  { id: 2, title: "Understanding MongoDB", author: "John Smith", des: "Deep dive into MongoDB." },
];

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const filtered = mockResults.filter(
      (blog) =>
        blog.title.toLowerCase().includes(query.toLowerCase()) ||
        blog.author.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
    setSearched(true);
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-purple-700">Search Blogs</h1>
      <form onSubmit={handleSearch} className="flex gap-2 mb-8">
        <input
          type="text"
          className="input-box flex-1"
          placeholder="Search by title or author..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn-dark px-6" type="submit">Search</button>
      </form>
      {searched && results.length === 0 && (
        <div className="text-center text-gray-400 text-xl py-20">
          <span className="block text-6xl mb-4">🔍</span>
          No results found.
        </div>
      )}
      {results.length > 0 && (
        <ul className="space-y-6">
          {results.map((blog) => (
            <li key={blog.id} className="border p-4 rounded-lg shadow bg-white">
              <h2 className="text-xl font-semibold mb-1">{blog.title}</h2>
              <div className="text-gray-600 mb-2">By {blog.author}</div>
              <p className="text-gray-700">{blog.des}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchPage;
