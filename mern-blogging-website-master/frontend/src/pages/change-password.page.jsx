import { useState } from "react";

const ChangePasswordPage = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      // You may want to add authentication (token) here
      const res = await fetch("http://localhost:3000/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setSuccess("Password changed successfully!");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-purple-200 px-2">
      <form
        className="w-full max-w-md bg-white/90 p-8 rounded-2xl shadow-2xl border border-purple-100"
        onSubmit={handleSubmit}
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-purple-700">Change Password</h1>
        <div className="mb-5">
          <label className="block text-gray-700 mb-1 font-medium">Current Password</label>
          <input
            type="password"
            className="input-box w-full"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
        </div>
        <div className="mb-5">
          <label className="block text-gray-700 mb-1 font-medium">New Password</label>
          <input
            type="password"
            className="input-box w-full"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>
        <div className="mb-5">
          <label className="block text-gray-700 mb-1 font-medium">Confirm New Password</label>
          <input
            type="password"
            className="input-box w-full"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        {error && <div className="text-red-500 text-center mb-4 font-medium">{error}</div>}
        {success && <div className="text-green-600 text-center mb-4 font-medium">{success}</div>}
        <button
          className="btn-dark w-full mt-2 py-3 text-lg rounded-full transition-transform active:scale-95 hover:bg-purple-800"
          type="submit"
          disabled={loading}
        >
          {loading ? "Changing..." : "Change Password"}
        </button>
      </form>
    </div>
  );
};

export default ChangePasswordPage;
