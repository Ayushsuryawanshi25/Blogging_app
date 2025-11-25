import logo from "../imgs/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar flex items-center justify-between px-6 py-4 bg-white shadow sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-10 h-10" />
          <span className="text-2xl font-bold text-purple-700 tracking-tight">Medium Clone</span>
        </Link>
      </div>
      <div className="flex items-center gap-6">
        <Link to="/" className="link text-lg font-medium hover:text-purple-700">Home</Link>
        <Link to="/editor" className="link text-lg font-medium hover:text-purple-700">Write</Link>
        <Link to="/manage" className="link text-lg font-medium hover:text-purple-700">Manage</Link>
        <Link to="/signin" className="btn-dark py-2 px-4 text-base">Sign In</Link>
        <Link to="/signup" className="btn-light py-2 px-4 text-base">Sign Up</Link>
      </div>
    </nav>
  );
};

export default Navbar;