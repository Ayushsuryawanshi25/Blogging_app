import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const UserAuthForm = ({ type }) => {
  const navigate = useNavigate();
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isSignup = type === "sign-up";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = isSignup
        ? { fullname, email, password }
        : { email, password };
      const endpoint = isSignup ? "/signup" : "/signin";
      const res = await fetch(`http://localhost:3000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }
      // Optionally store token: localStorage.setItem('token', data.token);
      navigate("/");
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-purple-200 px-2">
      <form
        className="w-full max-w-md bg-white/90 p-8 rounded-2xl shadow-2xl border border-purple-100"
        onSubmit={handleSubmit}
      >
        <h1 className="text-4xl font-gelasio font-bold text-center mb-2 text-purple-700">
          {isSignup ? "Join us today" : "Welcome back"}
        </h1>
        <p className="text-center text-gray-500 mb-8 text-lg">
          {isSignup ? "Create your account to start blogging." : "Sign in to your account."}
        </p>
        {isSignup && (
          <div className="mb-5">
            <label className="block text-gray-700 mb-1 font-medium">Full Name</label>
            <input
              name="fullname"
              type="text"
              placeholder="Full Name"
              className="input-box w-full focus:ring-2 focus:ring-purple-300"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              required
            />
          </div>
        )}
        <div className="mb-5">
          <label className="block text-gray-700 mb-1 font-medium">Email</label>
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="input-box w-full focus:ring-2 focus:ring-purple-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-5 relative">
          <label className="block text-gray-700 mb-1 font-medium">Password</label>
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="input-box w-full focus:ring-2 focus:ring-purple-300 pr-12"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            className="absolute right-3 top-9 text-purple-600 text-sm focus:outline-none"
            onClick={() => setShowPassword((v) => !v)}
            tabIndex={-1}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {error && <div className="text-red-500 text-center mb-4 font-medium">{error}</div>}
        <button
          className="btn-dark w-full mt-2 py-3 text-lg rounded-full transition-transform active:scale-95 hover:bg-purple-800"
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <span className="animate-pulse">{isSignup ? "Signing up..." : "Signing in..."}</span>
          ) : isSignup ? "Sign Up" : "Sign In"}
        </button>
        <div className="mt-8 text-center text-dark-grey text-lg">
          {isSignup ? (
            <>
              Already a member?
              <Link to="/signin" className="underline text-purple-700 text-lg ml-1 font-medium">
                Sign in here
              </Link>
            </>
          ) : (
            <>
              Don't have an account?
              <Link to="/signup" className="underline text-purple-700 text-lg ml-1 font-medium">
                Join us today
              </Link>
            </>
          )}
        </div>
      </form>
    </div>
  );
};

export default UserAuthForm;